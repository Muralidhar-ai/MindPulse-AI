from datetime import datetime
from pydantic import BaseModel, Field

class CheckInBase(BaseModel):
    name: str = Field(..., min_length=1, description="User's name or alias")
    mood_score: int = Field(..., ge=1, le=10, description="Mood score from 1 to 10")
    journal_text: str = Field(..., description="Journal text entry")
    typing_speed: float = Field(..., ge=0, description="Typing speed in words per minute")
    pause_count: int = Field(..., ge=0, description="Number of typing pauses")
    backspace_count: int = Field(..., ge=0, description="Number of backspace presses")
    voice_energy: float = Field(..., ge=0, description="Voice energy level (arbitrary units or db)")
    speech_rate: float = Field(..., ge=0, description="Speech rate in words per minute")

class CheckInCreate(CheckInBase):
    pass

class CheckInResponse(CheckInBase):
    id: int
    created_at: datetime
    risk_score: int
    risk_level: str
    explanation: str
    recommendation: str

    class Config:
        from_attributes = True
        # also support Pydantic v1 orm_mode just in case
        orm_mode = True
