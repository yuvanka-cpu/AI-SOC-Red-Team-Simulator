import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app
from app.models.user import User
from app.routers.auth import get_password_hash


@pytest.fixture
def client():
    # One in-memory database per test, so the real simulator.db is never touched.
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Base.metadata.create_all(engine)
    session = sessionmaker(bind=engine)

    def test_db():
        with session() as db:
            yield db

    app.dependency_overrides[get_db] = test_db
    yield TestClient(app)
    app.dependency_overrides.clear()


def register(client, name):
    return client.post("/api/auth/register", json={"username": name, "email": f"{name.strip()}@example.com", "password": "pw123456"})


def sign_in(client, name, password="pw123456"):
    response = client.post("/api/auth/login", data={"username": name, "password": password})
    assert response.status_code == 200, response.text
    return {"Authorization": "Bearer " + response.json()["access_token"]}


def run(client, headers):
    body = {"title": "t", "scenario_type": "Phishing campaign", "difficulty": "Beginner"}
    return client.post("/api/simulations/run", json=body, headers=headers).json()["id"]


def test_history_and_reports_need_a_login(client):
    register(client, "alice")
    sim = run(client, sign_in(client, "alice"))
    for path in ["history", f"{sim}", f"{sim}/report"]:
        assert client.get(f"/api/simulations/{path}").status_code == 401, path


def test_a_user_sees_only_their_own_simulations(client):
    register(client, "alice")
    register(client, "bob")
    alice, bob = sign_in(client, "alice"), sign_in(client, "bob")
    sim = run(client, alice)

    assert [s["id"] for s in client.get("/api/simulations/history", headers=alice).json()] == [sim]
    assert client.get("/api/simulations/history", headers=bob).json() == []
    for path in [f"{sim}", f"{sim}/report"]:
        assert client.get(f"/api/simulations/{path}", headers=alice).status_code == 200, path
        assert client.get(f"/api/simulations/{path}", headers=bob).status_code == 404, path


def test_spaces_around_a_username_are_ignored(client):
    assert register(client, " carol ").json()["username"] == "carol"
    sign_in(client, "carol")
    sign_in(client, "carol  ")
    assert register(client, "carol").status_code == 400
    assert register(client, "   ").status_code == 422


def test_an_account_already_saved_with_a_space_can_sign_in(client):
    # Written straight to the database, as the old register route would have saved it.
    db = next(app.dependency_overrides[get_db]())
    db.add(User(username="dave ", email="dave@example.com", hashed_password=get_password_hash("pw1")))
    db.commit()
    headers = sign_in(client, "dave", "pw1")
    assert client.get("/api/auth/me", headers=headers).status_code == 200


def test_a_new_password_needs_8_characters(client):
    for password, expected in [("", 422), ("1234567", 422), ("12345678", 200)]:
        body = {"username": f"erin{len(password)}", "email": f"erin{len(password)}@example.com", "password": password}
        assert client.post("/api/auth/register", json=body).status_code == expected, password
