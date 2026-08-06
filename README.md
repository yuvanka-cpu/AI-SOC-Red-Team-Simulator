# 🛡️ AI SOC vs Red Team Simulator

**AI-powered cybersecurity simulation platform for learning Red Team attacks and SOC (Blue Team) defense in a safe educational environment.**

An educational cybersecurity simulation platform where an AI Red Team and an AI Blue Team (SOC) compete in a safe, simulated environment. **No real attacks are performed. All attack events, telemetry, and detections are 100% synthetic for learning purposes.**

## 🎥 Project Demo

📹 **Watch the demo here:**

[▶️ AI SOC vs Red Team Simulator Demo](https://drive.google.com/file/d/1TBAjk_vGazG-SokyjZg1-YBz1kCD5VfO/view?usp=sharing)

## 📸 Project Screenshots

### Dashboard
![Dashboard](screenshots/Dashboard.png)

### AI Red Team Panel
![Red Team](screenshots/Red-team.png)

### AI SOC Panel
![SOC Panel](screenshots/AI-SOC.png)

### Incident Report
![Incident Report](screenshots/Incident-report.png)

### Simulation
![Simulation](screenshots/Simulation.png)

## 🛡️ Key Features

- **10 Core Pages**:
  1. **Login / Register**: JWT authentication & analyst profiles.
  2. **Dashboard**: Metrics cards (Simulations, Detected, Response time, Risk score), Recharts trend charts, and quick-launch panel.
  3. **New Simulation**: Select difficulty (Beginner, Intermediate, Advanced, Custom) & 8 scenarios (Phishing, Password spraying, Web app attack, Insider threat, Ransomware, Lateral movement, Data exfiltration, Privilege escalation).
  4. **AI Red Team Panel**: Attacker decisions, MITRE ATT&CK mappings, success probability & rationale.
  5. **AI SOC (Blue Team) Panel**: SIEM log monitoring, IOC detection, host isolation playbooks & response analytics.
  6. **Attack Timeline**: Interactive lifecycle timeline (Recon -> Access -> Persistence -> Detect -> Contain -> Recovery) with replay controls.
  7. **MITRE ATT&CK View**: Comprehensive tactic matrix with detection status badges & official reference links.
  8. **Live Logs**: Terminal-style SIEM log streaming console with filtering by Severity, Log Type, and Search.
  9. **Incident Report**: Executive summary, technical breakdown, attack chain, detected vs missed events, recommendations, and PDF printing.
  10. **Learning Mode**: Plain-English explanations, "Why it matters", and prevention best practices.
  - **Leaderboard**: Analyst rankings for threat mitigation.
  - **Interactive Network Topology**: Visual diagram showing enterprise node states (Normal, Targeted, Compromised, Isolated).

# 🛠 Technologies Used

## Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

## Backend
- Node.js
- Express.js

## Other
- MITRE ATT&CK Framework
- AI Simulation Logic
- REST APIs


## 🚀 Stack

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Lucide Icons + Recharts
- **Backend**: Python FastAPI + SQLAlchemy + Pydantic + PyJWT
- **Database**: SQLite (built-in) / PostgreSQL compatible
- **Containerization**: Docker & Docker Compose


## 🎯 Skills Demonstrated

- Cybersecurity Fundamentals
- MITRE ATT&CK Framework
- Security Operations Center (SOC)
- Threat Detection
- Incident Response
- SIEM Concepts
- Full Stack Development
- React
- FastAPI
- REST APIs
- Authentication (JWT)


## 💡 Why I Built This

This project was built to help cybersecurity students understand both attacker and defender perspectives through an interactive AI-powered simulation.

Instead of only reading theory, users can visualize how attacks happen, how SOC teams detect them, and how incidents are investigated.

## 🛠️ Quickstart

### Running locally:

1. **Start Backend**:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000
   ```

2. **Start Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. Open your browser at `http://localhost:3000`.

### Running with Docker Compose:

```bash


## 🚀 Future Improvements

- Machine Learning threat detection
- Real-time WebSocket logs
- Cloud deployment
- Multi-user SOC environment
- Threat Intelligence API integration
- Dark/Light theme

## 👩‍💻 Author

**Yuvanka M**

Computer Science Engineering (Cybersecurity)

GitHub: https://github.com/yuvanka-cpu

## 📄 License

This project is intended for educational purposes only.

docker-compose up --build
```
