from typing import Dict, Any

def generate_incident_report(sim_data: Dict[str, Any]) -> Dict[str, Any]:
    """Generates structured incident report sections."""
    total_steps = sim_data.get("total_steps", 0)
    detected = sim_data.get("detected_steps", 0)
    missed = sim_data.get("missed_steps", 0)
    detection_rate = sim_data.get("detection_rate_pct", 0.0)
    risk_score = sim_data.get("overall_risk_score", 5.0)
    # Runs saved before steps could be skipped have no "reached" flag.
    ran = [s for s in sim_data.get("steps", []) if s.get("reached", True)]

    exec_summary = (
        f"On {sim_data.get('scenario_type', 'Cyber')} simulation execution, the AI Red Team performed a "
        f"{len(ran)} of {total_steps} attack stages against the target enterprise network. The AI SOC Blue Team detected "
        f"{detected} out of {len(ran)} attack vectors, achieving an overall detection rate of {detection_rate}%. "
        f"The calculated composite enterprise risk score stands at {risk_score}/10."
    )

    tech_summary = (
        f"Average time to detect threat anomalies was {sim_data.get('time_to_detect_seconds', 0.0)} seconds, with an average "
        f"incident response and containment execution time of {sim_data.get('time_to_respond_seconds', 0.0)} seconds. "
        f"Primary techniques targeted initial access, credential dumping, and administrative lateral movement."
    )

    attack_chain = [
        f"Stage {s['step_id']}: [{s['tactic']}] {s['technique_id']} - {s['technique_name']}: {s['red_team_action']}"
        + ("" if s.get("reached", True) else " (not reached)")
        for s in sim_data.get("steps", [])
    ]

    detected_events = [
        f"Step {s['step_id']}: {s['technique_name']} on {s['target_node']} (Confidence: {s['detection_confidence']}%)"
        for s in ran if s.get("blue_team_detected")
    ]

    missed_events = [
        f"Step {s['step_id']}: {s['technique_name']} on {s['target_node']} - Attacker Action: {s['red_team_action']}"
        for s in ran if not s.get("blue_team_detected")
    ]

    recommendations = [
        "Enforce mandatory Multi-Factor Authentication (MFA) across all external remote access gateways and VPN endpoints.",
        "Deploy Endpoint Detection & Response (EDR) Script Block Logging for PowerShell (Event ID 4104).",
        "Implement Credential Guard to prevent memory dumping of LSASS process tokens.",
        "Restrict SMB administrative share access (C$, ADMIN$) across user subnets using Host-Based Firewalls.",
        "Maintain immutable off-site backups with automated restore drills to defend against Ransomware encryption."
    ]

    lessons_learned = [
        "Detection rules must be tuned to alert on low-frequency credential spraying attempts from distributed IP ranges.",
        "Automated playbook response significantly reduced time-to-containment from minutes to seconds.",
        "User security awareness training reduces initial spearphishing attachment click-through rates."
    ]

    return {
        "title": f"Incident Report: {sim_data.get('title', 'Cyber Simulation')}",
        "executive_summary": exec_summary,
        "technical_summary": tech_summary,
        "attack_chain": attack_chain,
        "detected_events": detected_events,
        "missed_events": missed_events,
        "recommendations": recommendations,
        "lessons_learned": lessons_learned,
        "metrics": {
            "risk_score": risk_score,
            "detection_rate": detection_rate,
            "ttd_sec": sim_data.get("time_to_detect_seconds", 0.0),
            "ttr_sec": sim_data.get("time_to_respond_seconds", 0.0)
        }
    }
