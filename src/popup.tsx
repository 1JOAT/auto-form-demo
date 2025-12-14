import { useState } from 'react';
import { createRoot } from 'react-dom/client';

export default function Popup() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const fillForm = async () => {
    setLoading(true);
    setStatus('Filling form...');

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      if (!tab.id) {
        setStatus('Error: No active tab found');
        setLoading(false);
        return;
      }

      if (!tab.url?.includes('demoqa.com')) {
        setStatus('Please navigate to demoqa.com/automation-practice-form first');
        setLoading(false);
        return;
      }

      chrome.tabs.sendMessage(
        tab.id,
        { action: 'fillForm' },
        (response) => {
          if (chrome.runtime.lastError) {
            setStatus(`Error: ${chrome.runtime.lastError.message}`);
            setLoading(false);
            return;
          }

          if (response?.success) {
            setStatus('Form filled and submitted successfully!');
          } else {
            setStatus(`Error: ${response?.error || 'Unknown error'}`);
          }
          setLoading(false);
        }
      );

    } catch (error) {
      setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setLoading(false);
    }
  };

  return (
    <div style={{
      width: '320px',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '16px'
      }}>
        <h2 style={{
          margin: 0,
          fontSize: '20px',
          fontWeight: '600'
        }}>
          Form AutoFill
        </h2>
      </div>

      <p style={{
        margin: '0 0 16px 0',
        fontSize: '14px',
        color: '#666',
        lineHeight: '1.5'
      }}>
        Automatically fill and submit the DemoQA practice form with sample data.
      </p>

      <button
        onClick={fillForm}
        disabled={loading}
        style={{
          width: '100%',
          padding: '14px',
          fontSize: '16px',
          fontWeight: '600',
          backgroundColor: loading ? '#9ca3af' : '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: loading ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          boxShadow: loading ? 'none' : '0 4px 12px rgba(102, 126, 234, 0.4)',
        }}
        onMouseOver={(e) => {
          if (!loading) {
            e.currentTarget.style.backgroundColor = '#5568d3';
          }
        }}
        onMouseOut={(e) => {
          if (!loading) {
            e.currentTarget.style.backgroundColor = '#667eea';
          }
        }}
      >
        {loading ? 'Processing...' : 'Fill & Submit Form'}
      </button>

      {status && (
        <div style={{
          marginTop: '16px',
          padding: '12px',
          backgroundColor: status.includes('Error') ? '#fee' : '#d4edda',
          color: status.includes('Error') ? '#c33' : '#155724',
          borderRadius: '8px',
          fontSize: '14px',
          lineHeight: '1.5',
          border: `1px solid ${status.includes('Error') ? '#fcc' : '#c3e6cb'}`
        }}>
          {status}
        </div>
      )}

      <div style={{
        marginTop: '16px',
        paddingTop: '16px',
        borderTop: '1px solid #e5e7eb',
        fontSize: '12px',
        color: '#9ca3af',
        textAlign: 'center'
      }}>
        Navigate to the form first, then click the button
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);