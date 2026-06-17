import React from 'react';
import { AlertCircle, ArrowLeft, Heart, ShieldAlert, CheckCircle2 } from 'lucide-react';

const ResultCard = ({ result, onBack }) => {
  const { name, risk_score, risk_level, explanation, recommendation } = result;

  // Circle progress calculation (radius = 70, circumference = 439.82)
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (risk_score / 100) * circumference;

  // Get matching styles, icons, and titles for risk levels
  const getRiskDetails = (level) => {
    switch (level) {
      case 'High':
        return {
          colorClass: 'risk-high',
          recClass: 'rec-high',
          icon: <ShieldAlert size={20} />,
          strokeColor: '#ef4444',
          shadowColor: 'rgba(239, 68, 68, 0.4)',
        };
      case 'Medium':
        return {
          colorClass: 'risk-medium',
          recClass: 'rec-medium',
          icon: <AlertCircle size={20} />,
          strokeColor: '#f59e0b',
          shadowColor: 'rgba(245, 158, 11, 0.4)',
        };
      case 'Low':
      default:
        return {
          colorClass: 'risk-low',
          recClass: 'rec-low',
          icon: <CheckCircle2 size={20} />,
          strokeColor: '#10b981',
          shadowColor: 'rgba(16, 185, 129, 0.4)',
        };
    }
  };

  const details = getRiskDetails(risk_level);

  // Parse explanation (split by semicolon to make bullet points)
  const parseExplanations = (expText) => {
    if (!expText) return [];
    if (expText.startsWith("Key contributing factors: ")) {
      return expText.replace("Key contributing factors: ", "").split("; ");
    }
    return [expText];
  };

  const explanationPoints = parseExplanations(explanation);

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
        <button className="btn btn-secondary" onClick={onBack} style={{ padding: '8px' }}>
          <ArrowLeft size={16} />
        </button>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>Check-In Results for {name}</h2>
      </div>

      <div className="result-container">
        {/* Left Column: Radial Circle */}
        <div className="result-radial-col">
          <div className="score-circle">
            <svg width="180" height="180">
              <circle
                className="circle-bg"
                cx="90"
                cy="90"
                r={radius}
              />
              <circle
                className="circle-val"
                cx="90"
                cy="90"
                r={radius}
                stroke={details.strokeColor}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{
                  filter: `drop-shadow(0 0 8px ${details.shadowColor})`,
                }}
              />
            </svg>
            <div className="score-text">
              <span className="score-number" style={{ color: details.strokeColor }}>{risk_score}</span>
              <span className="score-label">Risk Score</span>
            </div>
          </div>

          <div className={`risk-badge ${details.colorClass}`}>
            {details.icon}
            {risk_level} Stress Risk
          </div>
        </div>

        {/* Right Column: Breakdown & Recommendation */}
        <div className="result-details-col">
          {/* Explanation Section */}
          <div>
            <h3 className="result-section-title">
              <BrainCircuit size={18} /> Signal Breakdown
            </h3>
            <ul className="explanation-list">
              {explanationPoints.length > 0 ? (
                explanationPoints.map((point, idx) => (
                  <li key={idx} className="explanation-item">
                    <span className="explanation-item-bullet">•</span>
                    <span>{point}</span>
                  </li>
                ))
              ) : (
                <li className="explanation-item">
                  <span className="explanation-item-bullet">•</span>
                  <span>Behavioral rhythm patterns show normal fluctuations.</span>
                </li>
              )}
            </ul>
          </div>

          {/* Recommendation Box */}
          <div>
            <h3 className="result-section-title">
              <Heart size={18} /> Supportive Actions
            </h3>
            <div className={`rec-box ${details.recClass}`}>
              {recommendation}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn btn-primary" onClick={onBack}>
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
