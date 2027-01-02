from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from ..database import get_db
from ..models.simulation import SimulationRecord
from ..models.user import User
from ..schemas.simulation import SimulationCreateRequest, SimulationResponse
from ..services.simulation_engine import run_simulation
from ..services.report_generator import generate_incident_report
from .auth import get_current_user

router = APIRouter(prefix="/api/simulations", tags=["Simulations"])

@router.post("/run", response_model=SimulationResponse)
def create_and_run_simulation(
    req: SimulationCreateRequest,
    db: Session = Depends(get_db),
    current_user: Optional[User] = Depends(get_current_user)
):
    sim_result = run_simulation(req.scenario_type, req.difficulty)
    
    # Save simulation record to database
    record = SimulationRecord(
        user_id=current_user.id if current_user else None,
        title=sim_result["title"],
        scenario_type=sim_result["scenario_type"],
        difficulty=sim_result["difficulty"],
        overall_risk_score=sim_result["overall_risk_score"],
        time_to_detect_seconds=sim_result["time_to_detect_seconds"],
        time_to_respond_seconds=sim_result["time_to_respond_seconds"],
        detection_rate_pct=sim_result["detection_rate_pct"],
        total_steps=sim_result["total_steps"],
        detected_steps=sim_result["detected_steps"],
        missed_steps=sim_result["missed_steps"],
        simulation_data=sim_result
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    sim_result["id"] = record.id
    sim_result["created_at"] = record.created_at
    return sim_result

@router.get("/history", response_model=List[SimulationResponse])
def get_simulation_history(
    limit: int = 20,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    records = db.query(SimulationRecord).filter(SimulationRecord.user_id == current_user.id)\
        .order_by(SimulationRecord.created_at.desc()).limit(limit).all()
    results = []
    for r in records:
        data = dict(r.simulation_data)
        data["id"] = r.id
        data["created_at"] = r.created_at
        results.append(data)
    return results

def get_own_record(
    sim_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
) -> SimulationRecord:
    # Someone else's id answers 404, the same as a missing one, so ids cannot be probed.
    record = db.query(SimulationRecord).filter(
        SimulationRecord.id == sim_id, SimulationRecord.user_id == current_user.id
    ).first()
    if not record:
        raise HTTPException(status_code=404, detail="Simulation record not found")
    return record

@router.get("/{sim_id}", response_model=SimulationResponse)
def get_simulation_by_id(record: SimulationRecord = Depends(get_own_record)):
    data = dict(record.simulation_data)
    data["id"] = record.id
    data["created_at"] = record.created_at
    return data

@router.get("/{sim_id}/report")
def get_simulation_report(record: SimulationRecord = Depends(get_own_record)):
    return generate_incident_report(record.simulation_data)
