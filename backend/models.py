from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime
from sqlalchemy.sql import func
from database import Base

class CheckIn(Base):
    __tablename__ = "checkins"

    id = Column(Integer, primary_key=True, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    name = Column(String, nullable=False)
    mood_score = Column(Integer, nullable=False)
    journal_text = Column(String, nullable=False)
    typing_speed = Column(Float, nullable=False)
    pause_count = Column(Integer, nullable=False)
    backspace_count = Column(Integer, nullable=False)
    voice_energy = Column(Float, nullable=False)
    speech_rate = Column(Float, nullable=False)
    
    # Results computed by the risk engine
    risk_score = Column(Integer, nullable=False)
    risk_level = Column(String, nullable=False)
    explanation = Column(String, nullable=False)
    recommendation = Column(String, nullable=False)
