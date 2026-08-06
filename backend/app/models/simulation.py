from sqlalchemy import Column, Integer, String, Float, JSON, DateTime, ForeignKey
from datetime import datetime
from ..database import Base

class SimulationRecord(Base):
    __tablename__ = "simulation_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    title = Column(String, nullable=False)
    scenario_type = Column(String, nullable=False)
    difficulty = Column(String, nullable=False)
    status = Column(String, default="Completed") # In Progress, Completed, Failed
    overall_risk_score = Column(Float, default=0.0)
    time_to_detect_seconds = Column(Float, default=0.0)
    time_to_respond_seconds = Column(Float, default=0.0)
    detection_rate_pct = Column(Float, default=0.0)
    total_steps = Column(Integer, default=0)
    detected_steps = Column(Integer, default=0)
    missed_steps = Column(Integer, default=0)
    simulation_data = Column(JSON, nullable=False) # Full state payload
    created_at = Column(DateTime, default=datetime.utcnow)
