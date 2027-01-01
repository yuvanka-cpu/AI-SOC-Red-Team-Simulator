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
