MITRE_ATTACK_DB = {
    "T1566.001": {
        "id": "T1566.001",
        "name": "Spearphishing Attachment",
        "tactic": "Initial Access",
        "description": "Adversaries send spearphishing emails with malicious attachments to gain access to target systems.",
        "detection_strategy": "Inspect inbound email attachments using mail security gateways, execute suspicious attachments in sandboxes, and monitor macro execution.",
        "doc_url": "https://attack.mitre.org/techniques/T1566/001/",
        "tactics": ["Initial Access"],
        "prevention": "Antivirus/Antimalware, Audit, Network Intrusion Prevention, Restrict Web-Based Content, Software Configuration, User Account Management, User Training."
    },
    "T1110.003": {
        "id": "T1110.003",
        "name": "Password Spraying",
        "tactic": "Credential Access",
        "description": "Adversaries iterate through a list of usernames while trying a small number of commonly used passwords to avoid account lockouts.",
        "detection_strategy": "Monitor domain controller authentication logs for multiple failed logins across different accounts originating from the same source IP.",
        "doc_url": "https://attack.mitre.org/techniques/T1110/003/",
        "tactics": ["Credential Access"],
        "prevention": "Account Use Policies, Multi-factor Authentication, Password Policies."
    },
    "T1190": {
        "id": "T1190",
        "name": "Exploit Public-Facing Application",
        "tactic": "Initial Access",
        "description": "Adversaries attempt to take advantage of a weakness in an Internet-facing computer or program to cause unintended behavior.",
        "detection_strategy": "Monitor web application firewall (WAF) logs for SQL injection, command injection, or unauthorized directory traversal payloads.",
        "doc_url": "https://attack.mitre.org/techniques/T1190/",
        "tactics": ["Initial Access"],
        "prevention": "Application Isolation and Sandboxing, Exploit Protection, Filter Network Traffic, Limit Access to Resource Over Network, Network Segmentation, Privileged Account Management, Update Software, Vulnerability Scanning."
    },
    "T1078": {
        "id": "T1078",
        "name": "Valid Accounts",
        "tactic": "Stealth / Initial Access",
        "description": "Adversaries obtain and leverage credentials of existing accounts for access and lateral movement.",
        "detection_strategy": "Baseline user login hours, geolocation anomalies, and user behavior analytics (UEBA).",
        "doc_url": "https://attack.mitre.org/techniques/T1078/",
        "tactics": ["Stealth", "Persistence", "Privilege Escalation", "Initial Access"],
        "prevention": "Account Use Policies, Active Directory Configuration, Application Developer Guidance, Multi-factor Authentication, Password Policies, Privileged Account Management, User Account Management, User Training."
    },
    "T1059.001": {
        "id": "T1059.001",
        "name": "PowerShell Execution",
        "tactic": "Execution",
        "description": "Adversaries abuse PowerShell commands and scripts to execute malicious code on target Windows hosts.",
        "detection_strategy": "Enable Script Block Logging (Event ID 4104) and monitor process creation (Event ID 4688) for encoded command flags.",
        "doc_url": "https://attack.mitre.org/techniques/T1059/001/",
        "tactics": ["Execution"],
        "prevention": "Antivirus/Antimalware, Code Signing, Disable or Remove Feature or Program, Execution Prevention, Privileged Account Management."
    },
    "T1547.001": {
        "id": "T1547.001",
        "name": "Registry Run Keys / Startup Folder",
        "tactic": "Persistence",
        "description": "Adversaries add programs to the startup folder or registry run keys to achieve persistent execution on boot.",
        "detection_strategy": "Monitor modifications to HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run registry paths using EDR tooling.",
        "doc_url": "https://attack.mitre.org/techniques/T1547/001/",
        "tactics": ["Persistence", "Privilege Escalation"],
        "prevention": "MITRE says this is hard to block, so watch for it."
    },
    "T1068": {
        "id": "T1068",
        "name": "Exploitation for Privilege Escalation",
        "tactic": "Privilege Escalation",
        "description": "Adversaries exploit software vulnerabilities in local services or kernel code to elevate user permissions.",
        "detection_strategy": "Detect abnormal privilege assignment events and unauthenticated system token impersonation.",
        "doc_url": "https://attack.mitre.org/techniques/T1068/",
        "tactics": ["Privilege Escalation"],
        "prevention": "Application Isolation and Sandboxing, Execution Prevention, Exploit Protection, Threat Intelligence Program, Update Software."
    },
    "T1021.002": {
        "id": "T1021.002",
        "name": "SMB/Windows Admin Shares",
        "tactic": "Lateral Movement",
        "description": "Adversaries use valid credentials to remotely interact with administrative shares (C$, ADMIN$) to move laterally.",
        "detection_strategy": "Monitor network connections over port 445 and Event ID 5140 (Share Object Accessed).",
        "doc_url": "https://attack.mitre.org/techniques/T1021/002/",
        "tactics": ["Lateral Movement"],
        "prevention": "Filter Network Traffic, Limit Access to Resource Over Network, Password Policies, Privileged Account Management."
    },
    "T1003.001": {
        "id": "T1003.001",
        "name": "LSASS Memory Dumping",
        "tactic": "Credential Access",
        "description": "Adversaries attempt to dump LSASS process memory to extract plain text credentials and NT hashes.",
        "detection_strategy": "Enable Credential Guard and detect handle requests to lsass.exe (Process Access events with PROCESS_VM_READ permissions).",
        "doc_url": "https://attack.mitre.org/techniques/T1003/001/",
        "tactics": ["Credential Access"],
        "prevention": "Behavior Prevention on Endpoint, Credential Access Protection, Operating System Configuration, Password Policies, Privileged Account Management, Privileged Process Integrity, User Training."
    },
    "T1048.003": {
        "id": "T1048.003",
        "name": "Exfiltration Over Unencrypted Non-C2 Protocol",
        "tactic": "Exfiltration",
        "description": "Adversaries exfiltrate sensitive data over alternative unencrypted network protocols such as HTTP or DNS.",
        "detection_strategy": "Monitor large outbound data transfers, high volume DNS requests, and unusual external IP destinations.",
        "doc_url": "https://attack.mitre.org/techniques/T1048/003/",
        "tactics": ["Exfiltration"],
        "prevention": "Data Loss Prevention, Filter Network Traffic, Network Intrusion Prevention, Network Segmentation."
    },
    "T1486": {
        "id": "T1486",
        "name": "Data Encrypted for Impact (Ransomware)",
        "tactic": "Impact",
        "description": "Adversaries encrypt data on target systems to interrupt availability and demand ransom.",
        "detection_strategy": "Detect high-frequency file rename/modification operations, shadow copy deletion (vssadmin delete shadows), and canary file changes.",
        "doc_url": "https://attack.mitre.org/techniques/T1486/",
        "tactics": ["Impact"],
        "prevention": "Behavior Prevention on Endpoint, Data Backup."
    },
    "T1589": {
        "id": "T1589",
        "name": "Gather Victim Identity Information",
        "tactic": "Reconnaissance",
        "description": "Adversaries gather names, email addresses and other identity details before an attack.",
        "detection_strategy": "Watch for unusual lookups of staff directories and repeated probes for valid usernames.",
        "doc_url": "https://attack.mitre.org/techniques/T1589/",
        "tactics": ["Reconnaissance"],
        "prevention": "This happens before the attacker is inside, so it is hard to block."
    },
    "T1595": {
        "id": "T1595",
        "name": "Active Scanning",
        "tactic": "Reconnaissance",
        "description": "Adversaries scan the victim's systems over the network to find weak points.",
        "detection_strategy": "Watch web and firewall logs for many requests from one source in a short time.",
        "doc_url": "https://attack.mitre.org/techniques/T1595/",
        "tactics": ["Reconnaissance"],
        "prevention": "This happens before the attacker is inside, so it is hard to block."
    },
    "T1069.002": {
        "id": "T1069.002",
        "name": "Domain Groups Discovery",
        "tactic": "Discovery",
        "description": "Adversaries look up domain groups and who belongs to them.",
        "detection_strategy": "Watch for unusual directory queries about administrator groups.",
        "doc_url": "https://attack.mitre.org/techniques/T1069/002/",
        "tactics": ["Discovery"],
        "prevention": "MITRE says this is hard to block, so watch for it."
    },
    "T1685.005": {
        "id": "T1685.005",
        "name": "Clear Windows Event Logs",
        "tactic": "Defense Impairment",
        "description": "Adversaries clear Windows event logs to hide what they did.",
        "detection_strategy": "Alert on event 1102 (security log cleared) and send logs to a separate server.",
        "doc_url": "https://attack.mitre.org/techniques/T1685/005/",
        "tactics": ["Defense Impairment"],
        "prevention": "Encrypt Sensitive Information, Remote Data Storage, Restrict File and Directory Permissions."
    },
    "T1039": {
        "id": "T1039",
        "name": "Data from Network Shared Drive",
        "tactic": "Collection",
        "description": "Adversaries search network shares for files of interest and collect them.",
        "detection_strategy": "Watch for one account reading an unusual number of shared files.",
        "doc_url": "https://attack.mitre.org/techniques/T1039/",
        "tactics": ["Collection"],
        "prevention": "MITRE says this is hard to block, so watch for it."
    },
    "T1560.001": {
        "id": "T1560.001",
        "name": "Archive via Utility",
        "tactic": "Collection",
        "description": "Adversaries compress or encrypt collected data before they send it out.",
        "detection_strategy": "Watch for archive tools run by service accounts and for large new archives.",
        "doc_url": "https://attack.mitre.org/techniques/T1560/001/",
        "tactics": ["Collection"],
        "prevention": "Audit."
    },
    "T1048.002": {
        "id": "T1048.002",
        "name": "Exfiltration Over Asymmetric Encrypted Non-C2 Protocol",
        "tactic": "Exfiltration",
        "description": "Adversaries steal data over an encrypted protocol such as HTTPS, to a server outside their control channel.",
        "detection_strategy": "Watch for large uploads to unknown destinations.",
        "doc_url": "https://attack.mitre.org/techniques/T1048/002/",
        "tactics": ["Exfiltration"],
        "prevention": "Data Loss Prevention, Filter Network Traffic, Network Intrusion Prevention, Network Segmentation."
    },
    "T1210": {
        "id": "T1210",
        "name": "Exploitation of Remote Services",
        "tactic": "Lateral Movement",
        "description": "Adversaries exploit a software flaw to get into other systems inside the network.",
        "detection_strategy": "Watch domain controllers for abnormal authentication attempts.",
        "doc_url": "https://attack.mitre.org/techniques/T1210/",
        "tactics": ["Lateral Movement"],
        "prevention": "Application Isolation and Sandboxing, Disable or Remove Feature or Program, Exploit Protection, Network Segmentation, Privileged Account Management, Threat Intelligence Program, Update Software, Vulnerability Scanning."
    }
}
