import React from 'react';
import { Calendar, User, BarChart3, Activity, Heart, ArrowUpRight, Smile } from 'lucide-react';

const Dashboard = ({ checkIns, onStartCheckIn, onViewDetails }) => {
  
  // Calculate statistics
  const totalCheckIns = checkIns.length;
  
  const avgMood = totalCheckIns > 0
    ? (checkIns.reduce((acc, curr) => acc + curr.mood_score, 0) / totalCheckIns).toFixed(1)
    : 'N/A';

  const riskCounts = checkIns.reduce(
    (acc, curr) => {
      acc[curr.risk_level] = (acc[curr.risk_level] || 0) + 1;
      return acc;
    },
    { Low: 0, Medium: 0, High: 0 }
  );

  const lowPercent = totalCheckIns > 0 ? Math.round((riskCounts.Low / totalCheckIns) * 100) : 0;
  const mediumPercent = totalCheckIns > 0 ? Math.round((riskCounts.Medium / totalCheckIns) * 100) : 0;
  const highPercent = totalCheckIns > 0 ? Math.round((riskCounts.High / totalCheckIns) * 100) : 0;

  // Formatter for UTC dates
  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (e) {
      return dateStr;
    }
  };

  const getRiskClass = (level) => {
    if (level === 'High') return 'risk-high';
    if (level === 'Medium') return 'risk-medium';
    return 'risk-low';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      <div className="dashboard-title-row">
        <div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Welcome to your MindPulse Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Track and analyze behavioral stress markers over time.</p>
        </div>
        <button className="btn btn-primary" onClick={onStartCheckIn}>
          <Activity size={18} /> New Check-In
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: History list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} /> Activity Log
          </h2>

          {checkIns.length === 0 ? (
            <div className="empty-state">
              <Smile size={48} className="empty-state-icon" />
              <h3>No check-ins logged yet</h3>
              <p>Start your first early-warning wellness assessment to track your signals.</p>
              <button className="btn btn-primary" onClick={onStartCheckIn} style={{ marginTop: '10px' }}>
                Create First Check-In
              </button>
            </div>
          ) : (
            <div className="history-list">
              {checkIns.map((checkin) => (
                <div
                  key={checkin.id}
                  className="history-card"
                  onClick={() => onViewDetails(checkin)}
                >
                  <div className="history-info">
                    <div className="history-name-date">
                      <span className="history-name">{checkin.name}</span>
                      <span className="history-date">{formatDate(checkin.created_at)}</span>
                    </div>
                    <div className="history-journal-preview">
                      "{checkin.journal_text}"
                    </div>
                    <div className="history-metrics-row">
                      <div className="history-metric">
                        <span>Mood:</span>
                        <span style={{ color: 'white', fontWeight: 600 }}>{checkin.mood_score}/10</span>
                      </div>
                      <div className="history-metric">
                        <span>Speed:</span>
                        <span style={{ color: 'white', fontWeight: 600 }}>{Math.round(checkin.typing_speed)} WPM</span>
                      </div>
                      <div className="history-metric">
                        <span>Pauses:</span>
                        <span style={{ color: 'white', fontWeight: 600 }}>{checkin.pause_count}</span>
                      </div>
                    </div>
                  </div>
                  <div className="history-actions">
                    <span className={`risk-badge ${getRiskClass(checkin.risk_level)}`} style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                      {checkin.risk_level}
                    </span>
                    <ArrowUpRight size={16} style={{ color: 'var(--text-muted)' }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Statistics */}
        <div className="stats-card-grid">
          {/* Quick numbers */}
          <div className="stats-card">
            <h3 className="stats-card-title">
              <Heart size={16} style={{ color: 'var(--primary)' }} /> Summary Insights
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Avg Mood Score</div>
                <div className="stats-big-number">{avgMood}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Check-ins</div>
                <div className="stats-big-number">{totalCheckIns}</div>
              </div>
            </div>
          </div>

          {/* Stress Level Distribution */}
          <div className="stats-card">
            <h3 className="stats-card-title">
              <BarChart3 size={16} style={{ color: 'var(--secondary)' }} /> Stress Risk Distribution
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="dist-bar-wrapper">
                <div className="dist-bar-info">
                  <span>Low Risk (Stable)</span>
                  <span>{riskCounts.Low} ({lowPercent}%)</span>
                </div>
                <div className="dist-bar-track">
                  <div className="dist-bar-fill low" style={{ width: `${lowPercent}%` }} />
                </div>
              </div>

              <div className="dist-bar-wrapper">
                <div className="dist-bar-info">
                  <span>Medium Risk (Mild Stress)</span>
                  <span>{riskCounts.Medium} ({mediumPercent}%)</span>
                </div>
                <div className="dist-bar-track">
                  <div className="dist-bar-fill medium" style={{ width: `${mediumPercent}%` }} />
                </div>
              </div>

              <div className="dist-bar-wrapper">
                <div className="dist-bar-info">
                  <span>High Risk (Elevated Stress)</span>
                  <span>{riskCounts.High} ({highPercent}%)</span>
                </div>
                <div className="dist-bar-track">
                  <div className="dist-bar-fill high" style={{ width: `${highPercent}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
