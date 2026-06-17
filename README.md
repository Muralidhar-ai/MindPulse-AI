# MindPulse AI: Mental Health Early-Warning System

MindPulse AI is a privacy-aware, full-stack MVP application designed to detect early patterns of cognitive and emotional stress or burnout. By analyzing daily user inputs—such as a mood score, a journal entry, typing rhythm dynamics (speed, pauses, backspace edits), and speech characteristics (energy, speech rate)—the system identifies potential stress risks and provides supportive recommendations.

---

## ⚠️ Important Safety Disclaimer
**This system does NOT diagnose depression, burnout, anxiety, or any medical condition.** It is not a clinical tool. It is designed solely to detect stress-risk patterns and provide supportive suggestions.

*Disclaimer displayed on all client interfaces:*
> "This tool does not provide medical diagnosis. It only identifies possible stress-risk patterns and suggests supportive actions."

---

## Problem Statement
Chronic stress and burnout often manifest subtly in behavioral rhythms before an individual realizes they are struggling. Minor changes in typing dynamics (frequent pauses, high correction rates) and vocal patterns (flat tone, reduced speech rate) can serve as early-warning indicators of fatigue or cognitive load. MindPulse AI provides an accessible, private way for users to track these biomarkers daily, promoting proactive self-care.

---

## Features
- **Daily MindPulse Check-in Form**: Clean, dark-mode dashboard interface.
- **Real-Time Typing Rhythm Tracker**: Tracks writing speed (WPM), backspace key counts, and long pauses (>1.5 seconds) in real-time as the user types their journal.
- **Voice Rhythm Simulator**: A microphone scanner widget that simulates a speech recording, displays an audio waveform pulse animation, and generates representative vocal features (energy and speech rate).
- **Rule-Based Risk Calculation Engine**: Combines NLP word counts (stress words, negative words) and biometric features to compute a wellness risk score (0-100) and risk level (Low, Medium, High).
- **Activity Log & Dashboard**: Displays historical check-ins, average mood metrics, and overall stress risk distribution charts.
- **Collapsible Biometric Controls**: Enables manual adjustment/override of granular typing and vocal metrics for demonstration or custom evaluations.

---

## Tech Stack
- **Frontend**: React + Vite (JavaScript), Lucide Icons, Custom Glassmorphic CSS.
- **Backend**: Python FastAPI.
- **Database**: SQLite (SQLAlchemy ORM).
- **Analysis**: Rule-based scoring with natural language processing (case-insensitive keyword categorization).

---

## Project Flow
```
[ User Input (Name, Mood) ]
           │
           ├──► [ Typing Rhythm Tracker (WPM, Pauses, Backspaces) ] ──┐
           │                                                         │
           └──► [ Voice Simulator (Energy, Speech Rate) ] ───────────┼──► [ POST /checkin ]
                                                                     │
[ Journal Text Entry (Raw string) ] ─────────────────────────────────┘          │
                                                                                ▼
[ Client Response & Details ] ◄───────────────────────────────────────── [ FastAPI Server ]
(Circular progress, recommendations)                                            │
                                                                                ├──► [ risk_engine.py ]
                                                                                │    (Calculates score, level,
                                                                                │     explanation)
                                                                                ▼
                                                                        [ SQLite Database ]
                                                                        (mindpulse.db)
```

---

## Folder Structure
```
mindpulse-ai/
├── README.md
├── backend/
│   ├── main.py              # FastAPI endpoints and initialization
│   ├── database.py          # SQLite connection and session management
│   ├── models.py            # SQLAlchemy schema definition
│   ├── schemas.py           # Pydantic validation schemas
│   ├── risk_engine.py       # Stress risk rules & sentiment parser
│   └── requirements.txt     # Python backend dependencies
└── frontend/
    ├── package.json         # NPM package dependencies
    ├── vite.config.js       # Vite configuration
    ├── index.html           # Web mounting index
    └── src/
        ├── main.jsx         # App mounting entrypoint
        ├── App.jsx          # UI Router & main layout
        ├── index.css        # Glassmorphic Dark styling theme
        ├── components/
        │   ├── CheckInForm.jsx # Check-in form + real-time typing/voice metrics
        │   ├── ResultCard.jsx  # Stress score visualizer & recommendations
        │   └── Dashboard.jsx   # Logs feed & statistics summaries
        └── services/
            └── api.js       # Axios API client calls
```

---

## Setup & Execution

### 1. Backend Setup
1. Open a terminal in the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv .venv
   ```
3. Activate the virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     .venv\Scripts\Activate.ps1
     ```
   - **Windows (CMD)**:
     ```cmd
     .venv\Scripts\activate.bat
     ```
   - **macOS/Linux**:
     ```bash
     source .venv/bin/activate
     ```
4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the FastAPI development server:
   ```bash
   uvicorn backend.main:app --reload --port 8000
   ```
   *(The API will be available at `http://localhost:8000`)*

### 2. Frontend Setup
1. Open a terminal in the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install package dependencies:
   - *Note for Windows systems with disabled PowerShell scripting:*
     ```bash
     cmd.exe /c "npm install"
     ```
   - *For standard environments:*
     ```bash
     npm install
     ```
3. Launch the Vite local development server:
   - *Windows Bypass:*
     ```bash
     cmd.exe /c "npm run dev"
     ```
   - *Standard:*
     ```bash
     npm run dev
     ```
   *(The frontend will open at `http://localhost:3000`)*

---

## API Endpoints

### `POST /checkin`
Submits daily check-in metrics.
- **Request Body**:
  ```json
  {
    "name": "Jane Doe",
    "mood_score": 3,
    "journal_text": "I feel so exhausted and overwhelmed by the deadlines. I am tired.",
    "typing_speed": 18.5,
    "pause_count": 9,
    "backspace_count": 12,
    "voice_energy": 35.0,
    "speech_rate": 75.0
  }
  ```
- **Response**:
  ```json
  {
    "name": "Jane Doe",
    "mood_score": 3,
    "journal_text": "I feel so exhausted and overwhelmed by the deadlines. I am tired.",
    "typing_speed": 18.5,
    "pause_count": 9,
    "backspace_count": 12,
    "voice_energy": 35.0,
    "speech_rate": 75.0,
    "id": 1,
    "created_at": "2026-06-17T11:00:00Z",
    "risk_score": 90,
    "risk_level": "High",
    "explanation": "Key contributing factors: Low mood score (3/10) (+25 points); Stress-related words detected: exhausted, overwhelmed, tired (+15 points); Slow typing speed (18.5 WPM) indicating potential psychomotor retardation (+10 points); High pause count (9) during typing indicating hesitation/fatigue (+10 points); High edit rate (12 backspaces) suggesting fatigue or cognitive load (+5 points); Low voice energy (35.0) indicating possible flat affect or fatigue (+10 points); Slow speech rate (75.0 WPM) suggesting fatigue or withdrawal (+10 points)",
    "recommendation": "Your recent pattern shows a higher stress-risk signal. Please consider reaching out to a trusted person or a qualified mental health professional. If you feel unsafe, contact emergency support immediately."
  }
  ```

### `GET /checkins`
Retrieves all historical check-in logs, ordered by newest first.
- **Response**: List of check-in response objects.

---

## Future Enhancements
- **Machine Learning Integration**: Upgrade the rule-based risk calculator with a classification model (e.g. Logistic Regression or Random Forest) trained on psychomotor and vocal features.
- **Vocal Biomarker Extraction**: Integrate `Librosa` or `Web Audio API` directly on the server/client to compute genuine acoustic features (jitter, shimmer, fundamental frequency `F0`) from speech audio files.
- **Personalized Baselines**: Replace static thresholds with dynamic user-specific baselines (calculating deviations from the individual's 30-day average).
- **Explainable AI (XAI)**: Provide visual explanations (e.g., using SHAP values) showing how typing rhythms and voice indicators contributed to the stress risk score.
- **Mobile Application**: Port the dashboard into a native mobile app using React Native for push reminders and integration with device health logs.
