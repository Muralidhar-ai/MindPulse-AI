import React, { useState, useEffect } from 'react';
import { Activity, ShieldAlert, AlertTriangle } from 'lucide-react';
import { apiService } from './services/api';

import Dashboard from './components/Dashboard';
import CheckInForm from './components/CheckInForm';
import ResultCard from './components/ResultCard';

function App() {
  const [currentView, setCurrentView] = useState('DASHBOARD'); // DASHBOARD, CHECKIN_FORM, RESULT_CARD
  const [checkIns, setCheckIns] = useState([]);
  const [currentResult, setCurrentResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all check-ins on mount
  useEffect(() => {
    fetchCheckIns();
  }, []);

  const fetchCheckIns = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.getCheckIns();
      setCheckIns(data);
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Could not connect to the backend server. Please verify the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckInSubmit = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await apiService.createCheckIn(data);
      // Prepend the new check-in to local list
      setCheckIns(prev => [result, ...prev]);
      setCurrentResult(result);
      setCurrentView('RESULT_CARD');
    } catch (err) {
      setError(typeof err === 'string' ? err : 'Failed to submit check-in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      {/* Header Bar */}
      <header>
        <div className="logo" onClick={() => setCurrentView('DASHBOARD')} style={{ cursor: 'pointer' }}>
          <Activity className="logo-icon" size={24} />
          <span>MindPulse AI</span>
        </div>
        <div className="nav-buttons">
          {currentView !== 'DASHBOARD' && (
            <button className="btn btn-secondary" onClick={() => setCurrentView('DASHBOARD')}>
              Dashboard Home
            </button>
          )}
          {currentView === 'DASHBOARD' && (
            <button className="btn btn-primary" onClick={() => setCurrentView('CHECKIN_FORM')}>
              Check In
            </button>
          )}
        </div>
      </header>

      {/* Global Error Banner */}
      {error && (
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid var(--danger)',
          color: '#fca5a5',
          padding: '12px 20px',
          borderRadius: '10px',
          marginTop: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          fontSize: '0.9rem'
        }}>
          <AlertTriangle size={18} style={{ color: 'var(--danger)', flexShrink: 0 }} />
          <span>{error}</span>
          <button 
            onClick={() => setError(null)} 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#fecaca', 
              marginLeft: 'auto', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Main View Router */}
      <main>
        {currentView === 'DASHBOARD' && (
          <Dashboard 
            checkIns={checkIns} 
            onStartCheckIn={() => setCurrentView('CHECKIN_FORM')} 
            onViewDetails={(item) => {
              setCurrentResult(item);
              setCurrentView('RESULT_CARD');
            }} 
          />
        )}
        
        {currentView === 'CHECKIN_FORM' && (
          <CheckInForm 
            onSubmit={handleCheckInSubmit} 
            isLoading={isLoading} 
          />
        )}
        
        {currentView === 'RESULT_CARD' && currentResult && (
          <ResultCard 
            result={currentResult} 
            onBack={() => {
              setCurrentView('DASHBOARD');
              setCurrentResult(null);
            }} 
          />
        )}
      </main>

      {/* Safety Disclaimer Footer */}
      <footer>
        <div className="disclaimer-box">
          <ShieldAlert className="disclaimer-icon" size={18} />
          <div>
            <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '2px' }}>
              Safety Disclaimer
            </strong>
            This tool does not provide medical diagnosis. It only identifies possible stress-risk patterns and suggests supportive actions.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
