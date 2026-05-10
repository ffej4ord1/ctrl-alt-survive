import React, { useState, useEffect } from 'react';
import { isNarrationEnabled, toggleNarration } from '../lib/narration';

export default function NarrationToggle() {
  const [enabled, setEnabled] = useState(isNarrationEnabled());
  const [asked,   setAsked]   = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  // Check if we should show the first-time prompt
  useEffect(() => {
    try {
      const seen = localStorage.getItem('ctrl_alt_narration_asked');
      if (!seen) {
        setTimeout(() => setShowPrompt(true), 2000);
      }
    } catch {}
  }, []);

  function handleToggle() {
    const next = toggleNarration();
    setEnabled(next);
  }

  function handlePromptYes() {
    if (!isNarrationEnabled()) {
      const next = toggleNarration();
      setEnabled(next);
    }
    try { localStorage.setItem('ctrl_alt_narration_asked', 'true'); } catch {}
    setShowPrompt(false);
    setAsked(true);
  }

  function handlePromptNo() {
    try { localStorage.setItem('ctrl_alt_narration_asked', 'true'); } catch {}
    setShowPrompt(false);
    setAsked(true);
  }

  return (
    <>
      {/* Toggle button in header */}
      <button
        onClick={handleToggle}
        title={enabled ? 'Narration on — click to mute' : 'Narration off — click to enable'}
        style={{
          background: enabled ? 'var(--amber-dim,#3a2010)' : 'var(--surface)',
          border: `1px solid ${enabled ? 'var(--amber)' : 'var(--border)'}`,
          borderRadius: 'var(--radius)',
          padding: '4px 10px',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 5,
          transition: 'all 0.15s',
        }}
      >
        <span style={{ fontSize: '0.85rem' }}>{enabled ? '🔊' : '🔇'}</span>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: enabled ? 'var(--amber)' : 'var(--text3)' }}>
          {enabled ? 'Audio on' : 'Audio off'}
        </span>
      </button>

      {/* First-time prompt */}
      {showPrompt && (
        <div style={{
          position: 'fixed', bottom: 24, left: '50%',
          transform: 'translateX(-50%)',
          background: 'var(--bg2)', border: '1px solid var(--amber)',
          borderRadius: 12, padding: '16px 22px',
          zIndex: 600, maxWidth: 380, width: '90%',
          animation: 'fadeIn 0.3s ease',
          boxShadow: '0 4px 24px rgba(0,0,0,0.6)',
        }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--amber)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
            🔊 Audio narration available
          </div>
          <p style={{ fontFamily: 'var(--ff-body)', fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.6, marginBottom: 14 }}>
            This game can read key moments aloud — the narrator's output and breaking news alerts. Requires speakers or headphones.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              onClick={handlePromptYes}
              style={{
                flex: 1, background: 'var(--amber)', border: 'none',
                borderRadius: 8, padding: '9px 0',
                fontFamily: 'var(--ff-mono)', fontSize: '0.72rem',
                color: '#0C0A08', cursor: 'pointer', fontWeight: 500,
              }}
            >
              Enable narration
            </button>
            <button
              onClick={handlePromptNo}
              style={{
                flex: 1, background: 'none',
                border: '1px solid var(--border2)',
                borderRadius: 8, padding: '9px 0',
                fontFamily: 'var(--ff-mono)', fontSize: '0.72rem',
                color: 'var(--text3)', cursor: 'pointer',
              }}
            >
              No thanks
            </button>
          </div>
        </div>
      )}
    </>
  );
}
