import React, { useEffect, useState } from 'react';

export default function BreakingNewsAlert({ alert, onDismiss }) {
  const [visible,   setVisible]   = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Short delay before appearing — the "false calm" moment
    const t = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  function handleDismiss() {
    setDismissed(true);
    setTimeout(onDismiss, 400);
  }

  if (!alert) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 500,
      background: 'rgba(0,0,0,0.92)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
      opacity: dismissed ? 0 : visible ? 1 : 0,
      transition: 'opacity 0.35s ease',
    }}>
      <div style={{
        maxWidth: 560, width: '100%',
        background: '#0e0808',
        border: '2px solid var(--red2)',
        borderRadius: 14,
        overflow: 'hidden',
        animation: visible && !dismissed ? 'scalePop 0.4s ease' : 'none',
        boxShadow: '0 0 60px rgba(200,48,48,0.3)',
      }}>
        {/* Alert bar */}
        <div style={{
          background: 'var(--red2)',
          padding: '8px 20px',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            background: '#fff',
            animation: 'pulse 0.8s ease-in-out infinite',
          }} />
          <span style={{
            fontFamily: 'var(--ff-mono)', fontSize: '0.68rem',
            color: '#fff', letterSpacing: '0.2em', textTransform: 'uppercase',
            fontWeight: 600,
          }}>
            Breaking News Alert
          </span>
        </div>

        {/* Headline */}
        <div style={{ padding: '20px 24px 16px' }}>
          <h2 style={{
            fontFamily: 'var(--ff-head)', fontSize: 'clamp(1.1rem, 3vw, 1.45rem)',
            color: 'var(--text)', lineHeight: 1.3, marginBottom: 14,
            fontWeight: 700,
          }}>
            {alert.headline}
          </h2>

          {/* Detail */}
          <p style={{
            fontFamily: 'var(--ff-body)', fontSize: '0.9rem',
            color: 'var(--text2)', lineHeight: 1.7, marginBottom: 14,
          }}>
            {alert.detail}
          </p>

          {/* Family impact — the most important line */}
          <div style={{
            background: '#1a0808',
            border: '1px solid var(--red2)',
            borderLeft: '3px solid var(--red2)',
            borderRadius: 8,
            padding: '10px 14px',
            marginBottom: 20,
          }}>
            <div style={{
              fontFamily: 'var(--ff-mono)', fontSize: '0.58rem',
              color: 'var(--red2)', letterSpacing: '0.12em',
              textTransform: 'uppercase', marginBottom: 5,
            }}>
              Impact on the Henderson family
            </div>
            <p style={{
              fontFamily: 'var(--ff-body)', fontSize: '0.88rem',
              color: 'var(--text)', lineHeight: 1.6, fontStyle: 'italic',
            }}>
              {alert.familyImpact}
            </p>
          </div>

          {/* Effects preview */}
          {alert.familyEffects && Object.keys(alert.familyEffects).length > 0 && (
            <div style={{
              display: 'flex', gap: 7, flexWrap: 'wrap', marginBottom: 18,
            }}>
              {Object.entries(alert.familyEffects).map(([key, val]) => {
                if (val === 0) return null;
                const labels = {
                  savings:'Savings', gasFuel:'Fuel costs', groceries:'Groceries',
                  utilities:'Utilities', waterGarbage:'Water bill',
                  familyStress:'Family stress', marcusStress:'Marcus',
                  marcusJobSecurity:'Marcus job', danaJobSecurity:'Dana job',
                  homeValue:'Home value', homeInsurance:'Home insurance',
                  retirementBalance:'401k', stabilityScore:'Stability score',
                };
                const costKeys = ['gasFuel','groceries','utilities','waterGarbage','homeInsurance','familyStress','marcusStress','danaStress','aidenStress','houseStress'];
                const isBad = costKeys.includes(key) ? val > 0 : val < 0;
                const color = isBad ? 'var(--red2)' : 'var(--green2)';
                const label = labels[key];
                if (!label) return null;
                return (
                  <span key={key} style={{
                    fontFamily: 'var(--ff-mono)', fontSize: '0.62rem',
                    color, border: `1px solid ${color}`,
                    borderRadius: 8, padding: '2px 9px',
                    background: isBad ? '#1f0808' : '#0a1a0a',
                  }}>
                    {val > 0 ? '+' : ''}{typeof val === 'number' && Math.abs(val) >= 100
                      ? `$${Math.abs(val).toLocaleString()}`
                      : val} {label}
                  </span>
                );
              })}
            </div>
          )}

          <button
            onClick={handleDismiss}
            style={{
              width: '100%',
              background: 'var(--red2)',
              border: 'none', borderRadius: 8,
              padding: '12px 20px',
              fontFamily: 'var(--ff-mono)', fontSize: '0.75rem',
              color: '#fff', cursor: 'pointer', fontWeight: 500,
              letterSpacing: '0.06em',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e04040'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--red2)'; }}
          >
            Understood — continue
          </button>
        </div>
      </div>
    </div>
  );
}
