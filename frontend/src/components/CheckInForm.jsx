import React, { useState, useEffect, useRef } from 'react';
import { BrainCircuit, Mic, ChevronDown, ChevronUp, Loader2, RefreshCw } from 'lucide-react';

const CheckInForm = ({ onSubmit, isLoading }) => {
  // Core states
  const [name, setName] = useState('');
  const [moodScore, setMoodScore] = useState(5);
  const [journalText, setJournalText] = useState('');

  // Typing metric states
  const [typingSpeed, setTypingSpeed] = useState(0);
  const [pauseCount, setPauseCount] = useState(0);
  const [backspaceCount, setBackspaceCount] = useState(0);

  // Voice metric states
  const [voiceEnergy, setVoiceEnergy] = useState(50);
  const [speechRate, setSpeechRate] = useState(90);

  // UI state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(4);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [waveHeights, setWaveHeights] = useState(Array(8).fill(5));

  // Refs for tracking typing metrics
  const typingStartRef = useRef(null);
  const lastKeyTimeRef = useRef(null);
  const textLengthRef = useRef(0);
  const intervalRef = useRef(null);

  // Track backspace count & pause count
  const handleKeyDown = (e) => {
    const now = Date.now();

    // Initialize typing start time on first character
    if (!typingStartRef.current && journalText.length === 0) {
      typingStartRef.current = now;
    }

    // Check for Pause (idle time > 1.5 seconds)
    if (lastKeyTimeRef.current) {
      const idleTime = now - lastKeyTimeRef.current;
      if (idleTime > 1500) {
        setPauseCount(prev => prev + 1);
      }
    }

    lastKeyTimeRef.current = now;

    // Track backspaces
    if (e.key === 'Backspace') {
      setBackspaceCount(prev => prev + 1);
    }
  };

  // Calculate WPM in real-time as text changes
  const handleTextChange = (e) => {
    const text = e.target.value;
    setJournalText(text);
    textLengthRef.current = text.length;

    if (text.length === 0) {
      // Reset typing metrics if text is deleted entirely
      typingStartRef.current = null;
      lastKeyTimeRef.current = null;
      setTypingSpeed(0);
      setPauseCount(0);
      setBackspaceCount(0);
      return;
    }

    if (typingStartRef.current) {
      const elapsedMinutes = (Date.now() - typingStartRef.current) / 60000;
      if (elapsedMinutes > 0.01) {
        // Words count estimated as chars / 5
        const words = text.length / 5;
        const wpm = Math.round(words / elapsedMinutes);
        setTypingSpeed(wpm);
      } else {
        // Fallback calculation for first few seconds
        const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
        setTypingSpeed(wordCount > 0 ? Math.round(wordCount / 0.05) : 15);
      }
    }
  };

  // Simulated Voice Recording handler
  const handleVoiceRecord = () => {
    if (isRecording) return;

    setIsRecording(true);
    setRecordingSeconds(4);
    
    // Wave animation interval
    const waveInterval = setInterval(() => {
      setWaveHeights(Array.from({ length: 8 }, () => Math.floor(Math.random() * 25) + 4));
    }, 120);

    // Countdown and values generator
    let count = 4;
    const countInterval = setInterval(() => {
      count -= 1;
      setRecordingSeconds(count);
      
      if (count <= 0) {
        clearInterval(countInterval);
        clearInterval(waveInterval);
        setIsRecording(false);
        setWaveHeights(Array(8).fill(5));
        
        // Generate pseudo-random stress pattern metrics:
        // Standard distribution around normal mood, sometimes showing exhaustion
        const simulatedEnergy = Math.round(30 + Math.random() * 50); // 30 to 80
        const simulatedRate = Math.round(65 + Math.random() * 55); // 65 to 120
        setVoiceEnergy(simulatedEnergy);
        setSpeechRate(simulatedRate);
      }
    }, 1000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const data = {
      name,
      mood_score: parseInt(moodScore),
      journal_text: journalText || "No entry",
      typing_speed: parseFloat(typingSpeed) || 30.0,
      pause_count: parseInt(pauseCount),
      backspace_count: parseInt(backspaceCount),
      voice_energy: parseFloat(voiceEnergy),
      speech_rate: parseFloat(speechRate),
    };

    onSubmit(data);
  };

  const getMoodEmoji = (score) => {
    if (score <= 3) return { emoji: '😔', label: 'Struggling' };
    if (score <= 5) return { emoji: '😐', label: 'Okay' };
    if (score <= 7) return { emoji: '🙂', label: 'Good' };
    return { emoji: '😊', label: 'Excellent' };
  };

  const moodInfo = getMoodEmoji(moodScore);

  return (
    <div className="card">
      <h2 className="form-title">Daily MindPulse Check-in</h2>
      <p className="form-subtitle">Complete your brief check-in to analyze your wellness patterns.</p>

      <form onSubmit={handleSubmit} className="checkin-form">
        <div className="form-grid">
          {/* User Name */}
          <div className="form-group">
            <label htmlFor="userName">Your Name or Alias</label>
            <input
              id="userName"
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name..."
              required
              disabled={isLoading}
            />
          </div>

          {/* Mood Slider */}
          <div className="form-group">
            <label>
              Current Mood Score: {moodScore} / 10
              <span className="label-desc">1 (Low) to 10 (Excellent)</span>
            </label>
            <div className="mood-slider-container">
              <div className="mood-emojis">
                {[2, 5, 7, 9].map((score) => {
                  const m = getMoodEmoji(score);
                  return (
                    <div
                      key={score}
                      className={`mood-emoji-item ${Math.abs(moodScore - score) <= 1.5 ? 'active' : ''}`}
                      onClick={() => setMoodScore(score)}
                    >
                      <span>{m.emoji}</span>
                      <span className="emoji-label">{m.label}</span>
                    </div>
                  );
                })}
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={moodScore}
                onChange={(e) => setMoodScore(parseInt(e.target.value))}
                className="slider"
                disabled={isLoading}
              />
            </div>
          </div>
        </div>

        {/* Journal Input */}
        <div className="form-group">
          <label htmlFor="journalText">
            How was your day?
            <span className="label-desc">Type freely. We will calculate your speech patterns and rhythm.</span>
          </label>
          <textarea
            id="journalText"
            className="form-textarea"
            value={journalText}
            onChange={handleTextChange}
            onKeyDown={handleKeyDown}
            placeholder="Write down your thoughts, activities, and how you feel..."
            required
            disabled={isLoading}
          />
          
          {/* Real-time typing indicators */}
          {journalText.length > 0 && (
            <div className="live-metrics-box">
              <div className="live-metrics-title">
                <BrainCircuit size={16} /> Live Typing Analytics
              </div>
              <div className="live-metrics-grid">
                <div className="live-metric-card">
                  <div className="live-metric-val">{typingSpeed}</div>
                  <div className="live-metric-label">Est. Speed (WPM)</div>
                </div>
                <div className="live-metric-card">
                  <div className="live-metric-val">{pauseCount}</div>
                  <div className="live-metric-label">Pauses (&gt;1.5s)</div>
                </div>
                <div className="live-metric-card">
                  <div className="live-metric-val">{backspaceCount}</div>
                  <div className="live-metric-label">Backspace Counts</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Simulated voice recorder */}
        <div className="form-group">
          <label>
            Voice Tone Analysis
            <span className="label-desc">Record a 4s speech snippet to estimate vocal energy & speed</span>
          </label>
          <div className="voice-simulator-container">
            <button
              type="button"
              className={`voice-mic-btn ${isRecording ? 'recording' : ''}`}
              onClick={handleVoiceRecord}
              disabled={isLoading || isRecording}
            >
              <Mic size={24} />
            </button>
            <div className="voice-status-wrapper">
              <div className="voice-status-title">
                {isRecording ? `Recording... Speak naturally (${recordingSeconds}s)` : 'Click Mic to scan voice rhythm'}
              </div>
              <div className="voice-status-subtitle">
                {!isRecording && (voiceEnergy !== 50 || speechRate !== 90)
                  ? `Calculated values - Energy: ${voiceEnergy} | Rate: ${speechRate} WPM`
                  : 'Calculates energy and speech rate parameters.'}
              </div>
              {isRecording && (
                <div className="wave-container">
                  {waveHeights.map((h, i) => (
                    <div
                      key={i}
                      className="wave-bar active"
                      style={{ height: `${h}px` }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Collapsible advanced manual tuning */}
        <div
          className="advanced-trigger"
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <span>Advanced Biometric Controls (Manual Override)</span>
          {showAdvanced ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>

        {showAdvanced && (
          <div className="advanced-panel">
            <div className="form-group">
              <label htmlFor="advSpeed">Typing WPM</label>
              <input
                id="advSpeed"
                type="number"
                className="form-input"
                value={typingSpeed}
                onChange={(e) => setTypingSpeed(Math.max(0, parseFloat(e.target.value) || 0))}
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="advPauses">Pause Count</label>
              <input
                id="advPauses"
                type="number"
                className="form-input"
                value={pauseCount}
                onChange={(e) => setPauseCount(Math.max(0, parseInt(e.target.value) || 0))}
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="advBackspace">Backspace Count</label>
              <input
                id="advBackspace"
                type="number"
                className="form-input"
                value={backspaceCount}
                onChange={(e) => setBackspaceCount(Math.max(0, parseInt(e.target.value) || 0))}
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="advEnergy">Voice Energy</label>
              <input
                id="advEnergy"
                type="number"
                className="form-input"
                value={voiceEnergy}
                onChange={(e) => setVoiceEnergy(Math.max(0, parseFloat(e.target.value) || 0))}
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="advRate">Speech Rate (WPM)</label>
              <input
                id="advRate"
                type="number"
                className="form-input"
                value={speechRate}
                onChange={(e) => setSpeechRate(Math.max(0, parseFloat(e.target.value) || 0))}
                disabled={isLoading}
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '10px' }}
          disabled={isLoading || isRecording || !name.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 className="spinner" size={18} /> Analyzing MindPulse...
            </>
          ) : (
            'Analyze Stress Signals'
          )}
        </button>
      </form>
    </div>
  );
};

export default CheckInForm;
