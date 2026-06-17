import re
from typing import Tuple, List

# Core dictionaries for rule-based text analysis
STRESS_WORDS = {
    "stress", "stressed", "burnout", "overwhelm", "overwhelmed", "exhausted", 
    "tired", "pressure", "deadline", "deadlines", "worry", "worried", "worrying",
    "panic", "panicked", "anxious", "anxiety", "sleepy", "insomnia", "burden",
    "heavy", "tension", "struggle", "struggling", "scared", "fear"
}

NEGATIVE_WORDS = {
    "sad", "sadness", "bad", "lonely", "loneliness", "hopeless", "hopelessness", 
    "hurt", "hate", "angry", "anger", "worthless", "pain", "crying", "cry", "dark", 
    "gloomy", "miserable", "failure", "fail", "failed", "alone", "depressed",
    "empty", "crying", "tears", "ache", "guilt", "guilty"
}

def analyze_text(text: str) -> Tuple[List[str], List[str]]:
    """
    Tokenizes text and checks against stress and negative word lists.
    Returns lists of matched words.
    """
    if not text:
        return [], []
    
    # Simple regex to split words by non-alphanumeric characters, lowercase them
    words = re.findall(r'\b\w+\b', text.lower())
    
    matched_stress = [word for word in words if word in STRESS_WORDS]
    matched_neg = [word for word in words if word in NEGATIVE_WORDS]
    
    return matched_stress, matched_neg

def calculate_risk(
    mood_score: int,
    journal_text: str,
    typing_speed: float,
    pause_count: int,
    backspace_count: int,
    voice_energy: float,
    speech_rate: float
) -> Tuple[int, str, str, str]:
    """
    Main risk engine calculating score, risk level, explanation, and recommendations.
    
    Returns:
        (risk_score, risk_level, explanation, recommendation)
    """
    score = 0
    explanations = []

    # 1. Mood Score Checks
    if mood_score <= 3:
        score += 25
        explanations.append(f"Low mood score ({mood_score}/10) (+25 points)")
    elif 4 <= mood_score <= 6:
        score += 10
        explanations.append(f"Moderate mood score ({mood_score}/10) (+10 points)")

    # 2. Text Analysis
    matched_stress, matched_neg = analyze_text(journal_text)
    
    stress_points = len(matched_stress) * 5
    if stress_points > 25:
        stress_points = 25
    if stress_points > 0:
        score += stress_points
        unique_stress = list(set(matched_stress))[:4]
        explanations.append(f"Stress-related words detected: {', '.join(unique_stress)} (+{stress_points} points)")
        
    neg_points = len(matched_neg) * 3
    if neg_points > 15:
        neg_points = 15
    if neg_points > 0:
        score += neg_points
        unique_neg = list(set(matched_neg))[:4]
        explanations.append(f"Negative sentiment words detected: {', '.join(unique_neg)} (+{neg_points} points)")

    # 3. Typing Speed Check
    if typing_speed < 25:
        score += 10
        explanations.append(f"Slow typing speed ({typing_speed:.1f} WPM) indicating potential psychomotor retardation (+10 points)")

    # 4. Pause Count Check
    if pause_count > 8:
        score += 10
        explanations.append(f"High pause count ({pause_count}) during typing indicating hesitation/fatigue (+10 points)")

    # 5. Backspace Count Check
    if backspace_count > 10:
        score += 5
        explanations.append(f"High edit rate ({backspace_count} backspaces) suggesting fatigue or cognitive load (+5 points)")

    # 6. Voice Energy Check
    if voice_energy < 40:
        score += 10
        explanations.append(f"Low voice energy ({voice_energy:.1f}) indicating possible flat affect or fatigue (+10 points)")

    # 7. Speech Rate Check
    if speech_rate < 80:
        score += 10
        explanations.append(f"Slow speech rate ({speech_rate:.1f} WPM) suggesting fatigue or withdrawal (+10 points)")

    # Cap final score at 100
    if score > 100:
        score = 100
        
    # Classify Risk Level
    if score <= 40:
        risk_level = "Low"
        recommendation = "Your pattern looks stable. Keep maintaining your routine, sleep, hydration, and breaks."
    elif 41 <= score <= 70:
        risk_level = "Medium"
        recommendation = "Your recent pattern shows possible stress. Consider taking a short break, doing breathing exercises, reducing workload, or talking to someone you trust."
    else:
        risk_level = "High"
        recommendation = "Your recent pattern shows a higher stress-risk signal. Please consider reaching out to a trusted person or a qualified mental health professional. If you feel unsafe, contact emergency support immediately."

    # Construct final explanation text
    if not explanations:
        explanation_text = "All analyzed behavioral, physiological, and emotional metrics are currently within stable baseline ranges."
    else:
        explanation_text = "Key contributing factors: " + "; ".join(explanations)

    return score, risk_level, explanation_text, recommendation
