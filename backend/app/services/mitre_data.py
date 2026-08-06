MITRE_ATTACK_DB = {
    "T1566.001": {
        "id": "T1566.001",
        "name": "Spearphishing Attachment",
        "tactic": "Initial Access",
        "description": "Adversaries send spearphishing emails with malicious attachments to gain access to target systems.",
        "detection_strategy": "Inspect inbound email attachments using mail security gateways, execute suspicious attachments in sandboxes, and monitor macro execution.",
        "doc_url": "https://attack.mitre.org/techniques/T1566/001/"
    },
    "T1110.003": {
        "id": "T1110.003",
        "name": "Password Spraying",
        "tactic": "Credential Access",
        "description": "Adversaries iterate through a list of usernames while trying a small number of commonly used passwords to avoid account lockouts.",
        "detection_strategy": "Monitor domain controller authentication logs for multiple failed logins across different accounts originating from the same source IP.",
        "doc_url": "https://attack.mitre.org/techniques/T1110/003/"
    },
    "T1190": {
        "id": "T1190",
        "name": "Exploit Public-Facing Application",
        "tactic": "Initial Access",
        "description": "Adversaries attempt to take advantage of a weakness in an Internet-facing computer or program to cause unintended behavior.",
        "detection_strategy": "Monitor web application firewall (WAF) logs for SQL injection, command injection, or unauthorized directory traversal payloads.",
        "doc_url": "https://attack.mitre.org/techniques/T1190/"
    },
    "T1078": {
        "id": "T1078",
        "name": "Valid Accounts",
        "tactic": "Defense Evasion / Initial Access",
        "description": "Adversaries obtain and leverage credentials of existing accounts for access and lateral movement.",
        "detection_strategy": "Baseline user login hours, geolocation anomalies, and user behavior analytics (UEBA).",
        "doc_url": "https://attack.mitre.org/techniques/T1078/"
    },
    "T1059.001": {
        "id": "T1059.001",
        "name": "PowerShell Execution",
        "tactic": "Execution",
        "description": "Adversaries abuse PowerShell commands and scripts to execute malicious code on target Windows hosts.",
        "detection_strategy": "Enable Script Block Logging (Event ID 4104) and monitor process creation (Event ID 4688) for encoded command flags.",
        "doc_url": "https://attack.mitre.org/techniques/T1059/001/"
    },
    "T1547.001": {
        "id": "T1547.001",
        "name": "Registry Run Keys / Startup Folder",
        "tactic": "Persistence",
        "description": "Adversaries add programs to the startup folder or registry run keys to achieve persistent execution on boot.",
        "detection_strategy": "Monitor modifications to HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run registry paths using EDR tooling.",
        "doc_url": "https://attack.mitre.org/techniques/T1547/001/"
    },
    "T1068": {
        "id": "T1068",
        "name": "Exploitation for Privilege Escalation",
        "tactic": "Privilege Escalation",
        "description": "Adversaries exploit software vulnerabilities in local services or kernel code to elevate user permissions.",
        "detection_strategy": "Detect abnormal privilege assignment events and unauthenticated system token impersonation.",
        "doc_url": "https://attack.mitre.org/techniques/T1068/"
    },
    "T1021.002": {
        "id": "T1021.002",
        "name": "SMB/Windows Admin Shares",
        "tactic": "Lateral Movement",
        "description": "Adversaries use valid credentials to remotely interact with administrative shares (C$, ADMIN$) to move laterally.",
        "detection_strategy": "Monitor network connections over port 445 and Event ID 5140 (Share Object Accessed).",
        "doc_url": "https://attack.mitre.org/techniques/T1021/002/"
    },
    "T1003.001": {
        "id": "T1003.001",
        "name": "LSASS Memory Dumping",
        "tactic": "Credential Access",
        "description": "Adversaries attempt to dump LSASS process memory to extract plain text credentials and NT hashes.",
        "detection_strategy": "Enable Credential Guard and detect handle requests to lsass.exe (Process Access events with PROCESS_VM_READ permissions).",
        "doc_url": "https://attack.mitre.org/techniques/T1003/001/"
    },
    "T1048.003": {
        "id": "T1048.003",
        "name": "Exfiltration Over Unencrypted Non-C2 Protocol",
        "tactic": "Exfiltration",
        "description": "Adversaries exfiltrate sensitive data over alternative unencrypted network protocols such as HTTP or DNS.",
        "detection_strategy": "Monitor large outbound data transfers, high volume DNS requests, and unusual external IP destinations.",
        "doc_url": "https://attack.mitre.org/techniques/T1048/003/"
    },
    "T1486": {
        "id": "T1486",
        "name": "Data Encrypted for Impact (Ransomware)",
        "tactic": "Impact",
        "description": "Adversaries encrypt data on target systems to interrupt availability and demand ransom.",
        "detection_strategy": "Detect high-frequency file rename/modification operations, shadow copy deletion (vssadmin delete shadows), and canary file changes.",
        "doc_url": "https://attack.mitre.org/techniques/T1486/"
    }
}
