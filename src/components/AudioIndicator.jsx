import React, { useEffect, useState, useRef } from 'react';
import { speak, stopNarration } from '../lib/narration';

// Waveform animation — 4 bars pulsing at different speeds
function Waveform({ color, active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3, height: 18 }}>
      {[0.6, 1.0, 0.75, 0.9].map((speed, i) => (
        <div key={i} style={{
          width: 3, borderRadius: 2,
          background: color,
          height: active ? `${10 + i * 3}px` : '4px',
          animation: active ? `waveBar ${speed}s ease-in-out infinite alternate` : 'none',
          animationDelay: `${i * 0.12}s`,
          transition: 'height 0.3s ease',
        }} />
      ))}
    </div>
  );
}

export default function AudioIndicator({ text, type, onDismiss }) {
  const [visible,  setVisible]  = useState(false);
  const [playing,  setPlaying]  = useState(true);
  const [dismissed,setDismissed]= useState(false);
  const autoTimer = useRef(null);

  const isAlert  = type === 'alert';
  const color    = isAlert ? 'var(--red2)' : 'var(--amber)';
  const bg       = isAlert ? '#1a0606'     : 'var(--bg2)';
  const border   = isAlert ? 'var(--red2)' : 'var(--amber)';

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 150);
    return () => clearTimeout(t);
  }, []);

  // Watch for speech ending
  useEffect(() => {
    if (!window.speechSynthesis) return;
    const check = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        setPlaying(false);
        clearInterval(check);
        // Auto-dismiss 3 seconds after speech ends
        autoTimer.current = setTimeout(() => handleDismiss(), 3000);
      }
    }, 300);
    return () => { clearInterval(check); };
  }, []);

  function handleRepeat() {
    stopNarration();
    setPlaying(true);
    if (autoTimer.current) clearTimeout(autoTimer.current);
    speak(text, isAlert ? { rate: 0.88, pitch: 0.9 } : { rate: 0.92, pitch: 0.95 });
    // Re-attach end watcher
    const check = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        setPlaying(false);
        clearInterval(check);
        autoTimer.current = setTimeout(() => handleDismiss(), 3000);
      }
    }, 300);
  }

  function handleDismiss() {
    if (dismissed) return;
    setDismissed(true);
    stopNarration();
    if (autoTimer.current) clearTimeout(autoTimer.current);
    setTimeout(onDismiss, 350);
  }

  const shortText = text && text.length > 90
    ? text.slice(0, 88) + '…'
    : text || '';

  return (
    <>
      {/* Waveform keyframes */}
      <style>{`
        @keyframes waveBar {
          from { transform: scaleY(0.4); }
          to   { transform: scaleY(1.6); }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
      `}</style>

      <div style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 450,
        width: 'min(520px, 92vw)',
        background: bg,
        border: `1px solid ${border}`,
        borderRadius: 12,
        padding: '11px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        boxShadow: `0 4px 24px rgba(0,0,0,0.55), 0 0 0 1px ${border}22`,
        opacity: dismissed ? 0 : visible ? 1 : 0,
        animation: visible && !dismissed ? 'slideUp 0.3s ease' : 'none',
        transition: 'opacity 0.35s ease',
      }}>
        {/* Waveform */}
        <div style={{ flexShrink: 0 }}>
          <Waveform color={color} active={playing} />
        </div>

        {/* Label + text */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontFamily: 'var(--ff-mono)', fontSize: '0.58rem',
            color, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 3,
          }}>
            {isAlert ? '⚑ Reading alert' : '◈ Narrator'} {playing ? '— playing' : '— finished'}
          </div>
          <div style={{
            fontFamily: 'var(--ff-body)', fontSize: '0.82rem',
            color: 'var(--text2)', lineHeight: 1.4,
            overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
          }}>
            {shortText}
          </div>
        </div>

        {/* Repeat button */}
        <button
          onClick={handleRepeat}
          title="Repeat audio"
          style={{
            flexShrink: 0,
            background: 'none',
            border: `1px solid ${border}`,
            borderRadius: 8,
            padding: '5px 10px',
            cursor: 'pointer',
            fontFamily: 'var(--ff-mono)', fontSize: '0.65rem',
            color, display: 'flex', alignItems: 'center', gap: 5,
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = isAlert ? '#2a0a0a' : 'var(--amber-dim,#3a2010)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}
        >
          ↺ Repeat
        </button>

        {/* Dismiss */}
        <button
          onClick={handleDismiss}
          title="Stop and dismiss"
          style={{
            flexShrink: 0,
            background: 'none', border: 'none',
            cursor: 'pointer', padding: '4px 6px',
            fontFamily: 'var(--ff-mono)', fontSize: '0.85rem',
            color: 'var(--text3)',
            transition: 'color 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = color; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text3)'; }}
        >
          ✕
        </button>
      </div>
    </>
  );
}
