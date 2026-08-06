from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models.simulation import SimulationRecord
from ..models.user import User

router = APIRouter(prefix="/api/leaderboard", tags=["Leaderboard"])

@router.get("", response_model=List[dict])
def get_leaderboard(limit: int = 10, db: Session = Depends(get_db)):
    # Highest detection rate, lowest response time, lowest risk score
    records = db.query(SimulationRecord, User)\
        .outerjoin(User, SimulationRecord.user_id == User.id)\
        .order_by(
            SimulationRecord.detection_rate_pct.desc(),
            SimulationRecord.time_to_respond_seconds.asc()
        ).limit(limit).all()

    leaderboard = []
    for rank, (sim, user) in enumerate(records, start=1):
        leaderboard.append({
            "rank": rank,
            "id": sim.id,
            "user_name": user.username if user else "Anonymous Analyst",
            "scenario_type": sim.scenario_type,
            "difficulty": sim.difficulty,
            "detection_rate_pct": sim.detection_rate_pct,
            "overall_risk_score": sim.overall_risk_score,
            "time_to_respond_seconds": sim.time_to_respond_seconds,
            "created_at": sim.created_at
        })
    
    return leaderboard
