import re
from pathlib import Path

from app.services import simulation_engine as engine


def run(monkeypatch, scenario, roll):
    # roll decides success and detection: 0.0 means yes to both, 0.999 means no.
    monkeypatch.setattr(engine.random, "random", lambda: roll)
    return engine.run_simulation(scenario, "Intermediate")


def statuses(result):
    return {node["id"]: node["status"] for node in result["network_nodes"]}


def test_hr_workstation_attack_changes_only_the_targeted_nodes(monkeypatch):
    result = statuses(run(monkeypatch, "Phishing campaign", 0.0))
    assert result["workstation-hr"] == "Isolated"
    assert result["fw-01"] == "Normal"
    assert result["webapp-01"] == "Normal"


def test_web_attack_reaches_the_web_application_node(monkeypatch):
    assert statuses(run(monkeypatch, "Web application attack", 0.0))["webapp-01"] == "Isolated"


def test_average_times_are_zero_when_nothing_is_detected(monkeypatch):
    result = run(monkeypatch, "Phishing campaign", 0.999)
    assert result["detected_steps"] == 0
    assert result["time_to_detect_seconds"] == 0


def test_every_scenario_on_the_menu_has_its_own_steps():
    # An unknown name silently runs Phishing, so the menu and the engine must match.
    page = Path(__file__).parents[2] / "frontend/src/pages/NewSimulationPage.tsx"
    menu = re.findall(r"title: '([^']+)'", page.read_text())
    assert len(menu) == 8
    for name in menu:
        assert name in engine.SCENARIO_TEMPLATES, name
        for step in engine.SCENARIO_TEMPLATES[name]:
            assert step["technique_id"] in engine.MITRE_ATTACK_DB, step["technique_id"]
