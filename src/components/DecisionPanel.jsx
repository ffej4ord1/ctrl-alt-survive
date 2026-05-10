import React, { useState } from 'react';
import { getDecisions, CATEGORY_COLORS, MORAL_COLORS } from '../lib/decisions';
import WildcardRoll from './WildcardRoll';

export default function DecisionPanel({ state, headline, onDecide, onWildcard, loading }) {
  const [custom,   setCustom]   = useState('');
  const [selected, setSelected] = useState(null);
  const decisions = getDecisions(state, headline);

  function handleSelect(d) {
    if (loading) return;
    setSelected(d.id);
    setTimeout(() => { onDecide(d); setSelected(null); }, 180);
  }

  function handleCustom() {
    if (!custom.trim() || loading) return;
    onDecide({ id:'custom', detail:custom.trim(), title:custom.trim(), investmentKey:null, category:'custom', moral:'gray' });
    setCustom('');
  }

  return (
    <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)' }}>

      {/* Wildcard roll */}
      <WildcardRoll state={state} onApply={onWildcard} disabled={loading} />

      {/* Section label */}
      <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 9 }}>
        Quarterly Decision — Choose One Action
      </div>

      {/* Decision grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        {decisions.map(d => {
          const moralColor = MORAL_COLORS[d.moral] || MORAL_COLORS.good;
          const catColor   = CATEGORY_COLORS[d.category] || 'var(--amber)';
          return (
            <button
              key={d.id}
              className={`btn-decision ${selected === d.id ? 'selected' : ''}`}
              onClick={() => handleSelect(d)}
              disabled={loading}
              style={{ borderLeft: `3px solid ${moralColor}` }}
            >
              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ color: catColor, fontSize: '0.88rem', marginTop: 2, flexShrink: 0 }}>{d.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.7rem', fontWeight: 500, color: catColor, marginBottom: 3, letterSpacing: '0.02em', display: 'flex', alignItems: 'center', gap: 6 }}>
                    {d.title}
                    {d.moral !== 'good' && (
                      <span style={{ fontSize: '0.55rem', color: moralColor, background: 'var(--bg3)', border: `1px solid ${moralColor}`, borderRadius: 8, padding: '1px 5px', letterSpacing: '0.06em', textTransform: 'uppercase', flexShrink: 0 }}>
                        {d.moral === 'gray' ? 'gray area' : d.moral === 'dark' ? 'desperate' : 'risky'}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text2)', lineHeight: 1.45 }}>{d.detail}</div>
                  {d.investmentKey && (
                    <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--amber)', marginTop: 4 }}>
                      ↳ Choose your investment amount
                    </div>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom input */}
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={custom}
          onChange={e => setCustom(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') handleCustom(); }}
          placeholder="Make your own decision — consequences are real and interpreted literally..."
          disabled={loading}
          style={{ flex: 1, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 14px', color: 'var(--text)', fontFamily: 'var(--ff-body)', fontSize: '0.88rem', outline: 'none' }}
          onFocus={e => { e.target.style.borderColor = 'var(--amber)'; }}
          onBlur={e => { e.target.style.borderColor = 'var(--border)'; }}
        />
        <button className="btn-ghost" onClick={handleCustom} disabled={loading || !custom.trim()}>Send ↗</button>
      </div>
      <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--text3)', marginTop: 5, lineHeight: 1.5 }}>
        Left border color: <span style={{ color: MORAL_COLORS.good }}>green = constructive</span> · <span style={{ color: MORAL_COLORS.gray }}>amber = gray area</span> · <span style={{ color: MORAL_COLORS.dark }}>rust = desperate</span> · <span style={{ color: MORAL_COLORS.evil }}>red = risky/wrong</span>
      </div>
    </div>
  );
}
