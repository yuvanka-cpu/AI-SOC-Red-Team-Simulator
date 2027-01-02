import random
from typing import Dict, Any, List
from .mitre_data import MITRE_ATTACK_DB
from .log_generator import generate_step_logs

SCENARIO_TEMPLATES = {
    "Phishing campaign": [
        {
            "stage": "Reconnaissance",
            "tactic": "Reconnaissance",
            "technique_id": "T1589",
            "red_action": "OSINT scraping of corporate directory & crafting spearphishing payload disguised as HR invoice.",
            "rationale": "Targeting HR personnel yields initial foothold without triggering endpoint network alarms.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.85,
            "blue_action": "Email gateway anti-spoofing check & SPF/DKIM validation alert.",
            "blue_detect_prob": 0.70
        },
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1566.001",
            "red_action": "User opens invoice.docm containing obfuscated VBA macro payload.",
            "rationale": "Macro downloads lightweight stage-1 dropper into APPDATA temp directory.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.75,
            "blue_action": "EDR process creation alert: winword.exe launching cmd.exe with encoded arguments.",
            "blue_detect_prob": 0.85
        },
        {
            "stage": "Persistence",
            "tactic": "Persistence",
            "technique_id": "T1547.001",
            "red_action": "Created HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run entry pointing to payload executable.",
            "rationale": "Ensures agent survives system reboots and maintains remote C2 connectivity.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.90,
            "blue_action": "SIEM Registry rule trigger: Unauthorized Run key addition under user hive.",
            "blue_detect_prob": 0.90
        },
        {
            "stage": "Lateral Movement",
            "tactic": "Lateral Movement",
            "technique_id": "T1021.002",
            "red_action": "Harvested local admin hashes via Mimikatz and attempted Pass-the-Hash to File Server.",
            "rationale": "File server contains sensitive payroll documents and shared network drives.",
            "target": "fileserver-01.corp.local",
            "base_prob": 0.65,
            "blue_action": "Active Directory anomaly detection: NTLM authentication spike across hosts.",
            "blue_detect_prob": 0.80
        },
        {
            "stage": "Exfiltration & Containment",
            "tactic": "Exfiltration",
            "technique_id": "T1048.003",
            "red_action": "Archived employee tax records and exfiltrated 450MB over encrypted HTTPS tunnel.",
            "rationale": "Fulfills primary Red Team objective of sensitive data exfiltration.",
            "target": "c2-external-server.com",
            "base_prob": 0.70,
            "blue_action": "SOC Analyst executed Automated Playbook: Isolated workstation-hr, revoked compromised credentials, blocked C2 IP.",
            "blue_detect_prob": 0.95
        }
    ],

    "Password spraying": [
        {
            "stage": "Reconnaissance",
            "tactic": "Reconnaissance",
            "technique_id": "T1589",
            "red_action": "Enumerated public O365 / VPN endpoints to generate valid corporate username list.",
            "rationale": "High-density username harvesting enables low-frequency spraying without triggering lockouts.",
            "target": "vpn-gateway.corp.com",
            "base_prob": 0.90,
            "blue_action": "SOC Threat Intelligence feed flagged domain enumeration probe.",
            "blue_detect_prob": 0.60
        },
        {
            "stage": "Credential Access",
            "tactic": "Credential Access",
            "technique_id": "T1110.003",
            "red_action": "Executed slow password spray ('Winter2026!') across 200 accounts from residential proxies.",
            "rationale": "Diffuses attempts across IP pool to bypass single-source rate limiting rules.",
            "target": "vpn-gateway.corp.com",
            "base_prob": 0.80,
            "blue_action": "SIEM Correlation rule: 45 failed logins across 30 users within 10 minutes.",
            "blue_detect_prob": 0.85
        },
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1078",
            "red_action": "Successfully authenticated to SSL VPN using valid credential pair for contractor account.",
            "rationale": "Contractor account lacked MFA enforcement.",
            "target": "vpn-gateway.corp.com",
            "base_prob": 0.85,
            "blue_action": "MFA anomaly log alert: Successful login without push notification challenge.",
            "blue_detect_prob": 0.75
        },
        {
            "stage": "Discovery",
            "tactic": "Discovery",
            "technique_id": "T1069.002",
            "red_action": "Queried Active Directory for Domain Admins and high-value servers using PowerView.",
            "rationale": "Map network topology and identify critical Domain Controllers.",
            "target": "dc01.corp.local",
            "base_prob": 0.80,
            "blue_action": "AD Sentinel Alert: LDAP search filter querying high-privilege group membership.",
            "blue_detect_prob": 0.88
        },
        {
            "stage": "Defense Impairment",
            "tactic": "Defense Impairment",
            "technique_id": "T1685.005",
            "red_action": "Attempted to erase Windows Event logs to cover tracks.",
            "rationale": "Delay SOC forensic investigation and obscure lateral movement path.",
            "target": "workstation-01.corp.local",
            "base_prob": 0.50,
            "blue_action": "SOC Incident Response: Account disabled, session terminated, firewall rule applied.",
            "blue_detect_prob": 0.98
        }
    ],

    "Web application attack": [
        {
            "stage": "Reconnaissance",
            "tactic": "Reconnaissance",
            "technique_id": "T1595",
            "red_action": "Automated dir-busting and OWASP ZAP scan on customer portal application.",
            "rationale": "Identify unpatched API endpoints and input validation flaws.",
            "target": "webapp.corp.com",
            "base_prob": 0.95,
            "blue_action": "WAF Rate Limit log: 5,000 HTTP 404 errors from single IP subnet.",
            "blue_detect_prob": 0.92
        },
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1190",
            "red_action": "Exploited SQL Injection in login endpoint to extract database hash table and bypass authentication.",
            "rationale": "Directly bypasses frontend security controls and grants admin session token.",
            "target": "webapp.corp.com",
            "base_prob": 0.85,
            "blue_action": "WAF Signature Match: SQLi payload detected (`UNION SELECT username, password FROM users`).",
            "blue_detect_prob": 0.95
        },
        {
            "stage": "Execution",
            "tactic": "Execution",
            "technique_id": "T1059.001",
            "red_action": "Uploaded malicious web shell via vulnerable profile picture upload handler.",
            "rationale": "Gives persistent web shell remote command execution capabilities on web server.",
            "target": "webapp-server-01.corp.local",
            "base_prob": 0.70,
            "blue_action": "File Integrity Monitoring (FIM) alert: Unexpected php/jsp file written to /var/www/uploads/.",
            "blue_detect_prob": 0.88
        },
        {
            "stage": "Exfiltration",
            "tactic": "Exfiltration",
            "technique_id": "T1048.003",
            "red_action": "Dumped customer credit card database records into CSV file.",
            "rationale": "Fulfills Red Team financial data exfiltration objective.",
            "target": "database-db01.corp.local",
            "base_prob": 0.80,
            "blue_action": "DLP Alert: Database query returning >50,000 sensitive records in single transaction.",
            "blue_detect_prob": 0.90
        }
    ],

    "Ransomware simulation": [
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1190",
            "red_action": "Compromised exposed RDP port with default credentials.",
            "rationale": "RDP access provides interactive GUI session for ransomware staging.",
            "target": "workstation-finance.corp.local",
            "base_prob": 0.85,
            "blue_action": "Network Firewall alert: RDP connection attempt from unverified external ASN.",
            "blue_detect_prob": 0.75
        },
        {
            "stage": "Privilege Escalation",
            "tactic": "Privilege Escalation",
            "technique_id": "T1068",
            "red_action": "Exploited Print Spooler vulnerability (PrintNightmare) to escalate to SYSTEM.",
            "rationale": "SYSTEM privileges required to disable Volume Shadow Copies and local EDR service.",
            "target": "workstation-finance.corp.local",
            "base_prob": 0.75,
            "blue_action": "EDR Exploit Prevention Alert: Spoolsv.exe spawned elevated cmd.exe process.",
            "blue_detect_prob": 0.92
        },
        {
            "stage": "Lateral Movement",
            "tactic": "Lateral Movement",
            "technique_id": "T1021.002",
            "red_action": "Pushed ransomware payload to all domain workstations via Group Policy Object (GPO) abuse.",
            "rationale": "Maximizes blast radius across entire domain simultaneously.",
            "target": "dc01.corp.local",
            "base_prob": 0.60,
            "blue_action": "AD Sentinel Alert: Unauthorized GPO modification detected on Domain Controller.",
            "blue_detect_prob": 0.95
        },
        {
            "stage": "Impact & Encryption",
            "tactic": "Impact",
            "technique_id": "T1486",
            "red_action": "Executed multi-threaded AES-256 file encryption and deleted volume shadow backups.",
            "rationale": "Render system data inaccessible and drop ransom note README_DECRYPT.txt.",
            "target": "all-domain-hosts",
            "base_prob": 0.90,
            "blue_action": "SOC Automated Response: Triggered emergency network segment isolation & restored from immutable backups.",
            "blue_detect_prob": 0.99
        }
    ],
    "Insider threat": [
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1078",
            "red_action": "A disgruntled employee signed in after hours with their own valid account.",
            "rationale": "A real account does not look like an intruder.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.95,
            "blue_action": "User behaviour analytics flagged a sign-in at an unusual hour.",
            "blue_detect_prob": 0.35
        },
        {
            "stage": "Credential Access",
            "tactic": "Credential Access",
            "technique_id": "T1003.001",
            "red_action": "Read stored credentials from workstation memory to get an administrator account.",
            "rationale": "Administrator access opens data the employee is not allowed to see.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.65,
            "blue_action": "EDR alert: an unexpected process read LSASS memory.",
            "blue_detect_prob": 0.80
        },
        {
            "stage": "Collection",
            "tactic": "Collection",
            "technique_id": "T1039",
            "red_action": "Used the stolen administrator account to copy restricted payroll folders.",
            "rationale": "The file server trusts the administrator account.",
            "target": "fileserver-01.corp.local",
            "base_prob": 0.80,
            "blue_action": "File audit alert: one account opened many restricted files.",
            "blue_detect_prob": 0.60
        },
        {
            "stage": "Exfiltration",
            "tactic": "Exfiltration",
            "technique_id": "T1048.003",
            "red_action": "Uploaded the copied files over plain FTP, with no encryption, to a personal server.",
            "rationale": "The data keeps its value after the employee loses access.",
            "target": "c2-external-server.com",
            "base_prob": 0.60,
            "blue_action": "Data loss prevention blocked a large upload to an unknown server.",
            "blue_detect_prob": 0.75
        }
    ],
    "Lateral movement": [
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1078",
            "red_action": "Signed in to the HR workstation with a stolen password.",
            "rationale": "One workstation is a starting point inside the network.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.85,
            "blue_action": "Identity alert: sign-in from an unfamiliar device.",
            "blue_detect_prob": 0.50
        },
        {
            "stage": "Credential Access",
            "tactic": "Credential Access",
            "technique_id": "T1003.001",
            "red_action": "Collected password hashes from workstation memory.",
            "rationale": "A hash can be used to sign in without knowing the password.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.70,
            "blue_action": "EDR alert: an unexpected process read LSASS memory.",
            "blue_detect_prob": 0.80
        },
        {
            "stage": "Lateral Movement",
            "tactic": "Lateral Movement",
            "technique_id": "T1021.002",
            "red_action": "Used Pass-the-Hash to open an administrative share on the file server.",
            "rationale": "Admin shares allow remote access to other machines.",
            "target": "fileserver-01.corp.local",
            "base_prob": 0.65,
            "blue_action": "Network alert: NTLM sign-in from a workstation to an admin share.",
            "blue_detect_prob": 0.70
        },
        {
            "stage": "Lateral Movement",
            "tactic": "Lateral Movement",
            "technique_id": "T1021.002",
            "red_action": "Moved from the file server to the domain controller over SMB.",
            "rationale": "Control of the domain controller means control of every account.",
            "target": "dc01.corp.local",
            "base_prob": 0.50,
            "blue_action": "Domain controller alert: unexpected administrative share access.",
            "blue_detect_prob": 0.90
        }
    ],
    "Data exfiltration": [
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1190",
            "red_action": "Exploited a flaw in the customer web application.",
            "rationale": "The web application can reach the customer database.",
            "target": "webapp-server-01.corp.local",
            "base_prob": 0.75,
            "blue_action": "Web application firewall alert: suspicious request pattern.",
            "blue_detect_prob": 0.65
        },
        {
            "stage": "Execution",
            "tactic": "Execution",
            "technique_id": "T1059.001",
            "red_action": "Ran a PowerShell script to search for customer records.",
            "rationale": "A built-in tool avoids installing anything new.",
            "target": "webapp-server-01.corp.local",
            "base_prob": 0.70,
            "blue_action": "Script Block Logging flagged an unusual PowerShell command.",
            "blue_detect_prob": 0.80
        },
        {
            "stage": "Collection",
            "tactic": "Collection",
            "technique_id": "T1560.001",
            "red_action": "Used a service account to stage customer records in an archive.",
            "rationale": "One archive is quicker to move than thousands of files.",
            "target": "fileserver-01.corp.local",
            "base_prob": 0.75,
            "blue_action": "File audit alert: a service account created a large archive.",
            "blue_detect_prob": 0.55
        },
        {
            "stage": "Exfiltration",
            "tactic": "Exfiltration",
            "technique_id": "T1048.002",
            "red_action": "Sent the archive out over HTTPS to a server the attacker controls.",
            "rationale": "Encryption hides the content from anyone watching the network.",
            "target": "c2-external-server.com",
            "base_prob": 0.65,
            "blue_action": "Data loss prevention flagged a large HTTPS upload to an unknown server.",
            "blue_detect_prob": 0.75
        }
    ],
    "Privilege escalation": [
        {
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1078",
            "red_action": "Signed in with a stolen standard user account.",
            "rationale": "A normal account draws little attention.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.85,
            "blue_action": "Identity alert: sign-in from an unfamiliar device.",
            "blue_detect_prob": 0.40
        },
        {
            "stage": "Privilege Escalation",
            "tactic": "Privilege Escalation",
            "technique_id": "T1068",
            "red_action": "Exploited the print service flaw PrintNightmare to gain SYSTEM rights.",
            "rationale": "SYSTEM rights give full control of the workstation.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.70,
            "blue_action": "EDR alert: the print service started an elevated command shell.",
            "blue_detect_prob": 0.85
        },
        {
            "stage": "Persistence",
            "tactic": "Persistence",
            "technique_id": "T1547.001",
            "red_action": "Added a registry run key so the access survives a restart.",
            "rationale": "The attacker does not want to repeat the break-in.",
            "target": "workstation-hr.corp.local",
            "base_prob": 0.80,
            "blue_action": "Registry monitoring flagged a new startup entry.",
            "blue_detect_prob": 0.65
        },
        {
            "stage": "Lateral Movement",
            "tactic": "Lateral Movement",
            "technique_id": "T1210",
            "red_action": "Exploited the Netlogon flaw ZeroLogon against the domain controller.",
            "rationale": "Domain administrator rights control the whole network.",
            "target": "dc01.corp.local",
            "base_prob": 0.45,
            "blue_action": "Domain controller alert: abnormal Netlogon authentication attempts.",
            "blue_detect_prob": 0.90
        }
    ]
}

STATUS_RANK = {"Normal": 0, "Targeted": 1, "Compromised": 2, "Isolated": 3}

def chance(probability: float) -> bool:
    return random.random() < probability

def run_simulation(scenario_type: str, difficulty: str) -> dict:
    # Fallback to Phishing if scenario not found
    template = SCENARIO_TEMPLATES.get(scenario_type, SCENARIO_TEMPLATES["Phishing campaign"])
    
    # Difficulty multiplier adjustment
    diff_multipliers = {
        "Beginner": {"red_prob": -0.15, "blue_detect": +0.15, "time_scale": 0.7, "contain": 0.60},
        "Intermediate": {"red_prob": 0.0, "blue_detect": 0.0, "time_scale": 1.0, "contain": 0.45},
        "Advanced": {"red_prob": +0.15, "blue_detect": -0.15, "time_scale": 1.4, "contain": 0.30},
        "Custom": {"red_prob": +0.05, "blue_detect": -0.05, "time_scale": 1.1, "contain": 0.40}
    }
    mods = diff_multipliers.get(difficulty, diff_multipliers["Intermediate"])

    steps = []
    all_logs = []
    total_detected = 0
    total_missed = 0
    total_time_detect = 0
    total_time_respond = 0
    stopped_at = None  # step where the attack failed or the host was isolated
    
    # Network nodes tracking
    nodes = [
        {"id": "fw-01", "name": "Perimeter Firewall", "type": "Firewall", "status": "Normal", "ip": "10.0.0.1"},
        {"id": "webapp-01", "name": "Web Application", "type": "Server", "status": "Normal", "ip": "10.0.1.50"},
        {"id": "workstation-hr", "name": "HR Workstation", "type": "Workstation", "status": "Normal", "ip": "10.0.2.105"},
        {"id": "fileserver-01", "name": "Corporate File Server", "type": "Server", "status": "Normal", "ip": "10.0.1.10"},
        {"id": "dc01", "name": "Primary Domain Controller", "type": "Domain Controller", "status": "Normal", "ip": "10.0.1.2"}
    ]

    for idx, item in enumerate(template, start=1):
        reached = stopped_at is None

        # Calculate success probability
        success_prob = min(0.99, max(0.1, item["base_prob"] + mods["red_prob"]))
        is_successful = reached and chance(success_prob)

        # Detection raises the alarm. Isolating the host is a separate result.
        detect_prob = min(0.99, max(0.1, item["blue_detect_prob"] + mods["blue_detect"]))
        is_detected = reached and chance(detect_prob)
        is_contained = is_detected and chance(mods["contain"])

        if reached:
            if is_detected:
                total_detected += 1
            else:
                total_missed += 1
            if not is_successful or is_contained:
                stopped_at = idx

        if not reached:
            response = "Not reached. The attack had already stopped."
            commentary = f"Not reached. The attack stopped at step {stopped_at}."
        elif is_contained:
            response = item["blue_action"]
            commentary = f"Red Team AI deployed {item['technique_id']}. SOC AI detected it with {round(detect_prob*100)}% confidence and isolated the host."
        elif is_detected:
            response = f"Detected, but isolation failed. A working response: {item['blue_action']}"
            commentary = f"Red Team AI deployed {item['technique_id']}. SOC AI raised an alert but did not isolate the host."
        else:
            response = f"Missed. No alert fired. A working response: {item['blue_action']}"
            commentary = f"Red Team AI performed {item['technique_id']}. SOC sensors missed it."

        ttd = round(random.uniform(5.0, 45.0) * mods["time_scale"], 1)
        ttr = round(ttd + random.uniform(10.0, 60.0) * mods["time_scale"], 1)
        # Only detected steps count, because the averages divide by total_detected.
        if is_detected:
            total_time_detect += ttd
            total_time_respond += ttr

        technique_info = MITRE_ATTACK_DB.get(item["technique_id"], {
            "id": item["technique_id"],
            "name": item["stage"],
            "tactic": item["tactic"],
            "description": "Simulated attack technique",
            "detection_strategy": "Monitor system telemetry.",
            "prevention": "No advice recorded.",
            "doc_url": "https://attack.mitre.org/"
        })

        step_data = {
            "step_id": idx,
            "stage": item["stage"],
            "tactic": item["tactic"],
            "technique_id": item["technique_id"],
            "technique_name": technique_info["name"],
            "red_team_action": item["red_action"],
            "red_team_rationale": item["rationale"],
            "success_probability": round(success_prob * 100, 1),
            "is_successful": is_successful,
            "reached": reached,
            "blue_team_action": response,
            "is_contained": is_contained,
            "blue_team_detected": is_detected,
            "detection_confidence": round(detect_prob * 100, 1) if is_detected else (round(random.uniform(20.0, 45.0), 1) if reached else 0.0),
            "time_to_detect_sec": ttd if is_detected else 0.0,
            "time_to_respond_sec": ttr if is_detected else 0.0,
            "target_node": item["target"],
            "severity": "Info" if not reached else ("Critical" if "Exfiltration" in item["tactic"] or "Impact" in item["tactic"] else ("High" if is_detected else "Medium")),
            "learning_notes": {
                "beginner_explanation": f"In this step, the attacker attempts {technique_info['name']} to gain control over {item['target']}.",
                "why_it_matters": f"If successful, this allows adversaries to proceed further into the network via {item['tactic']}.",
                "best_practices": f"To stop it: {technique_info['prevention']} To spot it: {technique_info['detection_strategy']}",
                "doc_url": technique_info["doc_url"]
            },
            "ai_commentary": commentary
        }

        # Generate realistic logs
        step_logs = generate_step_logs(step_data) if reached else []
        step_data["logs_generated"] = step_logs
        all_logs.extend(step_logs)

        # Update node status
        for node in nodes:
            host = item["target"].split(".")[0]
            hit = (
                host == node["id"]
                or (node["id"] == "webapp-01" and host.startswith("webapp"))
                or (host == "all-domain-hosts" and node["type"] != "Firewall")
            )
            if hit and reached:
                status = "Isolated" if is_contained else "Compromised" if is_successful else "Targeted"
                # A later step never lowers what already happened to the host.
                node["status"] = max(node["status"], status, key=STATUS_RANK.get)

        steps.append(step_data)

    total_steps = len(steps)
    reached_steps = total_detected + total_missed
    detection_rate = round((total_detected / reached_steps) * 100, 1) if reached_steps else 0.0
    avg_ttd = round(total_time_detect / total_detected, 1) if total_detected > 0 else 0.0
    avg_ttr = round(total_time_respond / total_detected, 1) if total_detected > 0 else 0.0
    
    # Calculate overall risk score (10.0 scale)
    base_risk = 7.5 if scenario_type in ["Ransomware simulation", "Data exfiltration"] else 5.5
    # An attack that reached its goal is worse than one that was stopped on the way.
    finished = bool(steps) and steps[-1]["is_successful"] and not steps[-1]["is_contained"]
    overall_risk_score = round(max(1.0, min(9.9, base_risk + (total_missed * 1.2) - (detection_rate * 0.03) + (3.0 if finished else 0.0))), 1)

    mitre_summary = []
    for s in steps:
        t_info = MITRE_ATTACK_DB.get(s["technique_id"], {})
        mitre_summary.append({
            "technique_id": s["technique_id"],
            "technique_name": s["technique_name"],
            "tactic": s["tactic"],
            "description": t_info.get("description", ""),
            "detection_status": "Not reached" if not s["reached"] else "Detected" if s["blue_team_detected"] else "Missed"
        })

    return {
        "title": f"Simulated {scenario_type} - {difficulty} Level",
        "scenario_type": scenario_type,
        "difficulty": difficulty,
        "overall_risk_score": overall_risk_score,
        "time_to_detect_seconds": avg_ttd,
        "time_to_respond_seconds": avg_ttr,
        "detection_rate_pct": detection_rate,
        "total_steps": total_steps,
        "detected_steps": total_detected,
        "missed_steps": total_missed,
        "steps": steps,
        "network_nodes": nodes,
        "mitre_summary": mitre_summary,
        "logs": all_logs
    }
