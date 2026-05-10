import React, { useEffect } from 'react';

export default function EventOverlay({ event, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, event.isDeath ? 5000 : 3500);
    return () => clearTimeout(t);
  }, [event, onDismiss]);

  const bg    = event.isDeath ? '#1A0A0A' : event.isGood ? '#0A1A0F' : '#1A100A';
  const color = event.isDeath ? '#B53030' : event.isGood ? '#3A8B5C' : '#D4843A';
  const icon  = event.isDeath ? '✦' : event.isGood ? '◈' : '⚑';
  const label = event.isDeath ? 'CRISIS' : event.isGood ? 'EVENT' : 'EVENT';

  return (
    <div
      onClick={onDismiss}
      style={{
        position:'absolute', inset:0,
        background:'rgba(0,0,0,0.82)',
        display:'flex', alignItems:'center', justifyContent:'center',
        zIndex:50, padding:32, cursor:'pointer',
        animation:'fadeIn 0.3s ease',
      }}
    >
      <div style={{
        background: bg,
        border:`2px solid ${color}`,
        borderRadius:12,
        padding:'32px 36px',
        maxWidth:420,
        textAlign:'center',
        animation:'fadeIn 0.3s ease',
      }}>
        <div style={{
          fontFamily:'var(--ff-mono)',
          fontSize:'0.65rem',
          color,
          letterSpacing:'0.2em',
          marginBottom:16,
        }}>
          {icon}  {label}  {icon}
        </div>
        <p style={{
          fontFamily:'var(--ff-body)',
          fontSize:'1.05rem',
          color:'var(--text)',
          lineHeight:1.65,
          marginBottom:20,
        }}>
          {event.desc}
        </p>
        <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--text3)', letterSpacing:'0.08em' }}>
          Tap to continue
        </div>
      </div>
    </div>
  );
}
