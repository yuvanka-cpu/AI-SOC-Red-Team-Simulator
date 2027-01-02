from pydantic import BaseModel
from typing import List, Dict, Any, Optional
from datetime import datetime

class SimulationCreateRequest(BaseModel):
    scenario_type: str # Phishing campaign, Password spraying, Web app attack, Insider threat, Ransomware, Lateral movement, Data exfiltration, Privilege escalation
    difficulty: str # Beginner, Intermediate, Advanced, Custom
    target_nodes: Optional[List[str]] = None
    custom_params: Optional[Dict[str, Any]] = None

class SimulationStep(BaseModel):
    step_id: int
    stage: str
    tactic: str
    technique_id: str
    technique_name: str
    red_team_action: str
    red_team_rationale: str
    success_probability: float
    is_successful: bool
    blue_team_action: str
    blue_team_detected: bool
    reached: bool = True
    is_contained: bool = False
    detection_confidence: float
    time_to_detect_sec: float
    time_to_respond_sec: float
    target_node: str
    severity: str
    logs_generated: List[Dict[str, Any]]
    learning_notes: Dict[str, Any]
    ai_commentary: str

class SimulationResponse(BaseModel):
    id: Optional[int] = None
    title: str
    scenario_type: str
    difficulty: str
    overall_risk_score: float
    time_to_detect_seconds: float
    time_to_respond_seconds: float
    detection_rate_pct: float
    total_steps: int
    detected_steps: int
    missed_steps: int
    steps: List[Dict[str, Any]]
    network_nodes: List[Dict[str, Any]]
    mitre_summary: List[Dict[str, Any]]
    logs: List[Dict[str, Any]]
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class LeaderboardEntry(BaseModel):
    id: int
    user_name: str
    scenario_type: str
    difficulty: str
    detection_rate_pct: float
    overall_risk_score: float
    time_to_respond_seconds: float
    created_at: datetime
