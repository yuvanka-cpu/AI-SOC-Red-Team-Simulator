import random
from datetime import datetime, timedelta

def generate_step_logs(step_info: dict) -> list:
    """Generate realistic cybersecurity log messages for a given simulation step."""
    logs = []
    base_time = datetime.utcnow()
    tech_id = step_info.get("technique_id", "T1078")
    target_node = step_info.get("target_node", "workstation-01.corp.local")
    is_detected = step_info.get("blue_team_detected", True)
    
    is_contained = step_info.get("is_contained", False)
    result = "" if step_info.get("is_successful", True) else " | Result: Failed"

    # 1. Endpoint / Sysmon Log
    logs.append({
        "timestamp": (base_time + timedelta(seconds=1)).isoformat() + "Z",
        "log_type": "Endpoint",
        "source": target_node,
        "event_id": 4688,
        "severity": "High" if is_detected else "Medium",
        "message": f"Process Created: cmd.exe /c {step_info.get('red_team_action')} | User: SYSTEM | Parent: explorer.exe{result}",
        "raw_json": {
            "Host": target_node,
            "TechniqueID": tech_id,
            "ProcessName": "powershell.exe" if "T1059" in tech_id else "cmd.exe",
            "CommandLine": step_info.get("red_team_action")
        }
    })

    # 2. Firewall / Network Log
    logs.append({
        "timestamp": (base_time + timedelta(seconds=2)).isoformat() + "Z",
        "log_type": "Firewall",
        "source": "fw-edge-01.corp.internal",
        "event_id": 1002,
        "severity": "Critical" if "Exfiltration" in step_info.get("tactic", "") else "Info",
        "message": f"SRC=192.168.1.105 DST=198.51.100.44 PROTO=TCP SPT=49152 DPT=443 ACTION={'DENIED' if is_contained else 'ALLOWED'} BYTES=14092",
        "raw_json": {
            "SrcIP": "192.168.1.105",
            "DstIP": "198.51.100.44",
            "Protocol": "TCP",
            "Action": "BLOCK" if is_contained else "PERMIT"
        }
    })

    # 3. Auth Log
    logs.append({
        "timestamp": (base_time + timedelta(seconds=3)).isoformat() + "Z",
        "log_type": "Auth",
        "source": "dc01.corp.local",
        "event_id": 4625,
        "severity": "Medium",
        "message": f"An account failed to log on. Subject: User=j.doe Workstation={target_node} Status=0xC000006D",
        "raw_json": {
            "Account": "j.doe",
            "Domain": "CORP",
            "AuthPackage": "NTLM"
        }
    })

    # 4. DNS Log if applicable
    if "Recon" in step_info.get("stage", "") or "Exfiltration" in step_info.get("tactic", ""):
        logs.append({
            "timestamp": (base_time + timedelta(seconds=4)).isoformat() + "Z",
            "log_type": "DNS",
            "source": "dns01.corp.local",
            "event_id": 3001,
            "severity": "High" if is_detected else "Low",
            "message": f"DNS Query: c2-command-control.attacker-domain.com | QueryType: A | Client: {target_node}",
            "raw_json": {
                "QueryName": "c2-command-control.attacker-domain.com",
                "ClientIP": "192.168.1.105"
            }
        })

    return logs
