from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from database import engine, get_db, Base
from models import CheckIn
from schemas import CheckInCreate, CheckInResponse
from risk_engine import calculate_risk

# Create tables in the SQLite database
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="MindPulse AI Backend",
    description="Mental Health Early-Warning System API",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for local MVP development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the MindPulse AI Early-Warning System API. Use /checkin and /checkins endpoints."}

@app.post("/checkin", response_model=CheckInResponse, status_code=status.HTTP_201_CREATED)
def create_checkin(checkin_in: CheckInCreate, db: Session = Depends(get_db)):
    try:
        # Run the inputs through the risk scoring engine
        risk_score, risk_level, explanation, recommendation = calculate_risk(
            mood_score=checkin_in.mood_score,
            journal_text=checkin_in.journal_text,
            typing_speed=checkin_in.typing_speed,
            pause_count=checkin_in.pause_count,
            backspace_count=checkin_in.backspace_count,
            voice_energy=checkin_in.voice_energy,
            speech_rate=checkin_in.speech_rate
        )
        
        # Instantiate the database record
        db_checkin = CheckIn(
            name=checkin_in.name,
            mood_score=checkin_in.mood_score,
            journal_text=checkin_in.journal_text,
            typing_speed=checkin_in.typing_speed,
            pause_count=checkin_in.pause_count,
            backspace_count=checkin_in.backspace_count,
            voice_energy=checkin_in.voice_energy,
            speech_rate=checkin_in.speech_rate,
            risk_score=risk_score,
            risk_level=risk_level,
            explanation=explanation,
            recommendation=recommendation
        )
        
        db.add(db_checkin)
        db.commit()
        db.refresh(db_checkin)
        return db_checkin
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while processing the check-in: {str(e)}"
        )

@app.get("/checkins", response_model=List[CheckInResponse])
def read_checkins(db: Session = Depends(get_db)):
    try:
        # Fetch check-ins ordered by creation date descending (newest first)
        checkins = db.query(CheckIn).order_by(CheckIn.created_at.desc()).all()
        return checkins
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An error occurred while fetching check-ins: {str(e)}"
        )
