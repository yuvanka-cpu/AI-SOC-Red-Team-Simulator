import os
import json
import random
import http.server
import socketserver
from datetime import datetime, timedelta

PORT = 8000

MITRE_ATTACK_DB = {
    "T1566.001": {"id": "T1566.001", "name": "Spearphishing Attachment", "tactic": "Initial Access", "description": "Adversaries send spearphishing emails with malicious attachments to gain access.", "doc_url": "https://attack.mitre.org/techniques/T1566/001/"},
    "T1110.003": {"id": "T1110.003", "name": "Password Spraying", "tactic": "Credential Access", "description": "Adversaries iterate through a list of usernames while trying a small number of commonly used passwords.", "doc_url": "https://attack.mitre.org/techniques/T1110/003/"},
    "T1190": {"id": "T1190", "name": "Exploit Public-Facing Application", "tactic": "Initial Access", "description": "Adversaries attempt to take advantage of a weakness in an Internet-facing application.", "doc_url": "https://attack.mitre.org/techniques/T1190/"},
    "T1021.002": {"id": "T1021.002", "name": "SMB/Windows Admin Shares", "tactic": "Lateral Movement", "description": "Adversaries use valid credentials to remotely interact with administrative shares.", "doc_url": "https://attack.mitre.org/techniques/T1021/002/"},
    "T1486": {"id": "T1486", "name": "Data Encrypted for Impact", "tactic": "Impact", "description": "Adversaries encrypt data on target systems to interrupt availability.", "doc_url": "https://attack.mitre.org/techniques/T1486/"}
}

def run_sim(scenario_type, difficulty):
    steps = [
        {
            "step_id": 1,
            "stage": "Initial Access",
            "tactic": "Initial Access",
            "technique_id": "T1566.001",
            "technique_name": "Spearphishing Attachment",
            "red_team_action": "OSINT directory scraping & spearphishing email with invoice.docm sent to HR.",
            "red_team_rationale": "HR employees regularly open email attachments, granting initial entry.",
            "success_probability": 85.0,
            "is_successful": True,
            "blue_team_action": "Email gateway anti-spoofing check & SPF/DKIM validation alert generated.",
            "blue_team_detected": True,
            "detection_confidence": 88.0,
            "time_to_detect_sec": 12.0,
            "time_to_respond_sec": 25.0,
            "target_node": "workstation-hr.corp.local",
            "severity": "High",
            "learning_notes": {
                "beginner_explanation": "Attacker sends an email with a malicious attached file.",
                "why_it_matters": "Phishing is the #1 initial attack vector worldwide.",
                "best_practices": "Deploy email filtering and user security awareness training.",
                "doc_url": "https://attack.mitre.org/techniques/T1566/001/"
            },
            "ai_commentary": "Red Team launched spearphishing. SOC Email Gateway generated anomaly alert."
        },
        {
            "step_id": 2,
            "stage": "Execution & Persistence",
            "tactic": "Execution",
            "technique_id": "T1059.001",
            "technique_name": "PowerShell Execution",
            "red_team_action": "Macro spawned encoded PowerShell command downloading stage-2 payload.",
            "red_team_rationale": "PowerShell execution enables fileless remote execution.",
            "success_probability": 75.0,
            "is_successful": True,
            "blue_team_action": "EDR Script Block Logging (Event ID 4104) flagged base64 string.",
            "blue_team_detected": True,
            "detection_confidence": 92.0,
            "time_to_detect_sec": 8.5,
            "time_to_respond_sec": 18.0,
            "target_node": "workstation-hr.corp.local",
            "severity": "Critical",
            "learning_notes": {
                "beginner_explanation": "Attacker runs hidden scripting language commands to download malware.",
                "why_it_matters": "Allows adversaries to control the host without relying on disk files.",
                "best_practices": "Enable Script Block Logging and restrict PowerShell execution policies.",
                "doc_url": "https://attack.mitre.org/techniques/T1059/001/"
            },
            "ai_commentary": "SOC EDR flagged unauthorized process creation."
        },
        {
            "step_id": 3,
            "stage": "Lateral Movement",
            "tactic": "Lateral Movement",
            "technique_id": "T1021.002",
            "red_team_action": "Attempted Pass-the-Hash over SMB to Corporate File Server.",
            "red_team_rationale": "File server holds confidential payroll and tax documents.",
            "success_probability": 65.0,
            "is_successful": False,
            "blue_team_action": "Active Directory Sentinel Alert: NTLM authentication anomaly.",
            "blue_team_detected": True,
            "detection_confidence": 85.0,
            "time_to_detect_sec": 14.0,
            "time_to_respond_sec": 30.0,
            "target_node": "fileserver-01.corp.local",
            "severity": "High",
            "learning_notes": {
                "beginner_explanation": "Attacker attempts to move from one computer to another using stolen login hashes.",
                "why_it_matters": "Prevents attackers from spreading across the entire corporate network.",
                "best_practices": "Restrict SMB shares and implement network micro-segmentation.",
                "doc_url": "https://attack.mitre.org/techniques/T1021/002/"
            },
            "ai_commentary": "Pass-the-hash attempt blocked by Active Directory Sentinel."
        },
        {
            "step_id": 4,
            "stage": "Containment & Recovery",
            "tactic": "Exfiltration",
            "technique_id": "T1048.003",
            "red_team_action": "Attempted exfiltration over HTTPS tunnel.",
            "red_team_rationale": "Complete primary data exfiltration objective.",
            "success_probability": 50.0,
            "is_successful": False,
            "blue_team_action": "SOC Analyst executed automated playbook: Isolated workstation-hr and blocked C2 IP.",
            "blue_team_detected": True,
            "detection_confidence": 95.0,
            "time_to_detect_sec": 5.0,
            "time_to_respond_sec": 12.0,
            "target_node": "c2-external-server.com",
            "severity": "Critical",
            "learning_notes": {
                "beginner_explanation": "Defender isolates compromised host to stop data exfiltration.",
                "why_it_matters": "Protects sensitive company data from leaving the network.",
                "best_practices": "Use automated EDR isolation playbooks.",
                "doc_url": "https://attack.mitre.org/techniques/T1048/003/"
            },
            "ai_commentary": "Automated playbook successfully isolated compromised host and contained threat."
        }
    ]

    nodes = [
        {"id": "fw-01", "name": "Perimeter Firewall", "type": "Firewall", "status": "Normal", "ip": "10.0.0.1"},
        {"id": "webapp-01", "name": "Web Application", "type": "Server", "status": "Targeted", "ip": "10.0.1.50"},
        {"id": "workstation-hr", "name": "HR Workstation", "type": "Workstation", "status": "Isolated", "ip": "10.0.2.105"},
        {"id": "fileserver-01", "name": "Corporate File Server", "type": "Server", "status": "Normal", "ip": "10.0.1.10"},
        {"id": "dc01", "name": "Primary Domain Controller", "type": "Domain Controller", "status": "Normal", "ip": "10.0.1.2"}
    ]

    logs = [
        {"timestamp": datetime.utcnow().isoformat() + "Z", "log_type": "Auth", "source": "dc01.corp.local", "event_id": 4625, "severity": "High", "message": "Failed NTLM authentication attempt for j.doe from 10.0.2.105"},
        {"timestamp": datetime.utcnow().isoformat() + "Z", "log_type": "Endpoint", "source": "workstation-hr.corp.local", "event_id": 4688, "severity": "Critical", "message": "Process Creation: cmd.exe /c powershell.exe -EncodedCommand Q2xlYXI="},
        {"timestamp": datetime.utcnow().isoformat() + "Z", "log_type": "Firewall", "source": "fw-edge-01.corp.internal", "event_id": 1002, "severity": "Critical", "message": "SRC=10.0.2.105 DST=198.51.100.44 PROTO=TCP SPT=49152 DPT=443 ACTION=DENIED BYTES=14092"},
        {"timestamp": datetime.utcnow().isoformat() + "Z", "log_type": "DNS", "source": "dns01.corp.local", "event_id": 3001, "severity": "Medium", "message": "DNS Query: malicious-c2-domain.com | QueryType: A | Client: 10.0.2.105"}
    ]

    mitre_summary = [
        {"technique_id": "T1566.001", "technique_name": "Spearphishing Attachment", "tactic": "Initial Access", "description": "Spearphishing attachment email.", "detection_status": "Detected"},
        {"technique_id": "T1059.001", "technique_name": "PowerShell Execution", "tactic": "Execution", "description": "Abuse PowerShell scripting.", "detection_status": "Detected"},
        {"technique_id": "T1021.002", "technique_name": "SMB/Windows Admin Shares", "tactic": "Lateral Movement", "description": "Pass-the-hash remote share access.", "detection_status": "Detected"},
        {"technique_id": "T1048.003", "technique_name": "Exfiltration Over Unencrypted Protocol", "tactic": "Exfiltration", "description": "Outbound data transfer attempt.", "detection_status": "Detected"}
    ]

    return {
        "title": f"Simulated {scenario_type} - {difficulty} Level",
        "scenario_type": scenario_type,
        "difficulty": difficulty,
        "overall_risk_score": 3.8,
        "time_to_detect_seconds": 9.8,
        "time_to_respond_seconds": 21.2,
        "detection_rate_pct": 100.0,
        "total_steps": 4,
        "detected_steps": 4,
        "missed_steps": 0,
        "steps": steps,
        "network_nodes": nodes,
        "mitre_summary": mitre_summary,
        "logs": logs
    }

class SimulatorHTTPHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/" or self.path.startswith("/?"):
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            static_file = os.path.join(os.path.dirname(__file__), "app", "static", "index.html")
            with open(static_file, "rb") as f:
                self.wfile.write(f.read())
            return
        elif self.path == "/api/health":
            self.send_json({"status": "healthy"})
            return
        else:
            return super().do_GET()

    def do_POST(self):
        if self.path == "/api/simulations/run":
            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            req = json.loads(post_data.decode('utf-8')) if post_data else {}
            res_data = run_sim(req.get("scenario_type", "Phishing campaign"), req.get("difficulty", "Intermediate"))
            self.send_json(res_data)
            return

    def send_json(self, data):
        body = json.dumps(data).encode('utf-8')
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    os.chdir(os.path.dirname(__file__))
    with socketserver.TCPServer(("127.0.0.1", PORT), SimulatorHTTPHandler) as httpd:
        print(f"AI SOC vs Red Team Simulator running at http://localhost:{PORT}")
        httpd.serve_forever()
