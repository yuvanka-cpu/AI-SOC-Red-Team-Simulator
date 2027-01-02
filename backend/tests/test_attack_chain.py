from app.services import simulation_engine as engine
from app.services.report_generator import generate_incident_report

# One tuple per step that runs: (attack works, defenders notice, isolation works).
WORKS_UNSEEN = (True, False, False)
SEEN_NOT_ISOLATED = (True, True, False)
ISOLATED = (True, True, True)
FAILS_UNSEEN = (False, False, False)


def run(monkeypatch, *steps, scenario="Phishing campaign"):
    rolls = []
    for works, seen, isolated in steps:
        rolls += [works, seen] + ([isolated] if seen else [])  # no alarm, no isolation roll
    monkeypatch.setattr(engine, "chance", lambda probability: rolls.pop(0))
    result = engine.run_simulation(scenario, "Intermediate")
    assert not rolls, "the engine ran fewer steps than the test expected"
    return result


def status(result, node):
    return next(n["status"] for n in result["network_nodes"] if n["id"] == node)


def test_an_isolated_step_ends_the_attack(monkeypatch):
    result = run(monkeypatch, ISOLATED)
    first, later = result["steps"][0], result["steps"][1:]
    assert first["reached"] and first["is_contained"]
    assert later and all(not s["reached"] and not s["blue_team_detected"] and s["logs_generated"] == [] for s in later)
    assert (result["detected_steps"], result["missed_steps"]) == (1, 0)
    assert result["detection_rate_pct"] == 100.0
    assert status(result, "workstation-hr") == "Isolated"


def test_a_failed_step_ends_the_attack(monkeypatch):
    result = run(monkeypatch, WORKS_UNSEEN, FAILS_UNSEEN)
    assert [s["reached"] for s in result["steps"]][:3] == [True, True, False]
    assert result["missed_steps"] == 2


def test_detection_without_isolation_lets_the_attack_continue(monkeypatch):
    length = len(engine.SCENARIO_TEMPLATES["Phishing campaign"])
    result = run(monkeypatch, *[SEEN_NOT_ISOLATED] * length)
    assert all(s["reached"] for s in result["steps"])
    assert "Isolated" not in [n["status"] for n in result["network_nodes"]]
    assert result["steps"][0]["blue_team_action"].startswith("Detected, but isolation failed")


def test_a_missed_step_does_not_claim_a_response(monkeypatch):
    result = run(monkeypatch, FAILS_UNSEEN)
    assert result["steps"][0]["blue_team_action"].startswith("Missed. No alert fired.")


def test_a_later_step_never_lowers_a_machine_status(monkeypatch):
    first = engine.SCENARIO_TEMPLATES["Phishing campaign"][0]
    monkeypatch.setitem(engine.SCENARIO_TEMPLATES, "Twice", [first, first])
    result = run(monkeypatch, WORKS_UNSEEN, FAILS_UNSEEN, scenario="Twice")
    assert status(result, "workstation-hr") == "Compromised"


def test_logs_show_whether_the_attack_worked_and_whether_it_was_blocked(monkeypatch):
    failed = run(monkeypatch, FAILS_UNSEEN)["logs"]
    assert "Result: Failed" in failed[0]["message"]
    noticed = run(monkeypatch, SEEN_NOT_ISOLATED, FAILS_UNSEEN)["steps"][0]["logs_generated"]
    assert "Result: Failed" not in noticed[0]["message"]
    assert "ACTION=ALLOWED" in noticed[1]["message"], "an alarm alone blocks nothing"


def test_an_attack_that_finishes_is_riskier_than_one_that_was_stopped(monkeypatch):
    length = len(engine.SCENARIO_TEMPLATES["Phishing campaign"])
    finished = run(monkeypatch, *[SEEN_NOT_ISOLATED] * length)
    stopped = run(monkeypatch, ISOLATED)
    assert finished["overall_risk_score"] > stopped["overall_risk_score"]


def test_the_report_does_not_count_steps_that_never_ran(monkeypatch):
    report = generate_incident_report(run(monkeypatch, ISOLATED))
    assert "1 out of 1" in report["executive_summary"]
    assert report["missed_events"] == []
    assert report["attack_chain"][-1].endswith("(not reached)")


def test_a_run_saved_before_this_change_still_gets_a_report(monkeypatch):
    saved = run(monkeypatch, ISOLATED)
    saved["steps"] = [{k: v for k, v in s.items() if k not in ("reached", "is_contained")} for s in saved["steps"]]
    report = generate_incident_report(saved)
    assert "(not reached)" not in report["attack_chain"][0]
