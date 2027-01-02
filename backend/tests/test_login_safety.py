import os
import subprocess
import sys
from pathlib import Path

from app.routers import auth
from test_access import client, register  # noqa: F401  (client is a fixture)

BACKEND = Path(__file__).parents[1]


def attempt(client, name, password="pw123456"):
    return client.post("/api/auth/login", data={"username": name, "password": password}).status_code


def test_five_wrong_passwords_pause_the_login(client, monkeypatch):
    register(client, "frank")
    register(client, "grace")
    assert [attempt(client, "frank", "nope") for _ in range(5)] == [400] * 5
    assert attempt(client, "frank") == 429, "even the right password waits"
    assert attempt(client, " frank ") == 429, "spaces must not dodge the pause"
    assert attempt(client, "grace") == 200, "other users are not affected"
    monkeypatch.setattr(auth, "PAUSE_SECONDS", 0)
    assert attempt(client, "frank") == 200, "the pause ends"


def test_a_good_login_resets_the_count(client):
    register(client, "heidi")
    for _ in range(2):
        assert [attempt(client, "heidi", "nope") for _ in range(4)] == [400] * 4
        assert attempt(client, "heidi") == 200


def signing_key(value):
    env = {k: v for k, v in os.environ.items() if k != "SECRET_KEY"}
    if value is not None:
        env["SECRET_KEY"] = value
    code = "from app.config import settings; print(settings.SECRET_KEY)"
    return subprocess.run([sys.executable, "-c", code], cwd=BACKEND, env=env,
                          capture_output=True, text=True, check=True).stdout.strip()


def test_signing_key_is_random_unless_one_is_set():
    assert signing_key(None) != signing_key(None)
    assert len(signing_key("")) >= 32
    assert signing_key("a-key-set-by-the-owner") == "a-key-set-by-the-owner"
