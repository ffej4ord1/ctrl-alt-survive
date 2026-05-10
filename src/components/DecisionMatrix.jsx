import React, { useState } from 'react';
import { getDecisions, MORAL_COLORS, CATEGORY_COLORS, getDecisionHighlight } from '../lib/decisions';
import WildcardRoll from './WildcardRoll';

const GROUPS = [
  { key: 'constructive', label: 'Constructive',          sub: 'Builds toward stability',       icon: '◈', moral: 'good',    color: '#3A8B5C' },
  { key: 'gray',         label: 'Gray Area',             sub: 'Tradeoffs involved',            icon: '◐', moral: 'gray',    color: '#D4843A' },
  { key: 'desperate',    label: 'Desperate',             sub: 'High cost, high need',          icon: '◇', moral: 'dark',    color: '#8B5030' },
  { key: 'risky',        label: 'Risky / Morally Wrong', sub: 'Real consequences, real risk',  icon: '◻', moral: 'evil',    color: '#8B1A1A' },
  { key: 'wait',         label: 'Do Nothing',            sub: 'Watch and wait this quarter',   icon: '○', moral: 'neutral', color: '#4A4440' },
];

function assignGroup(decision) {
  if      (decision.moral === 'evil')    return 'risky';
  else if (decision.moral === 'dark')    return 'desperate';
  else if (decision.moral === 'gray')    return 'gray';
  else if (decision.moral === 'neutral') return 'wait';
  else                                   return 'constructive';
}

export default function DecisionMatrix({ state, headline, onDecide, onWildcard, onHover, loading }) {
  const [openKey, setOpenKey] = useState(null);
  const [custom,  setCustom]  = useState('');

  const decisions = getDecisions(state, headline);
  const grouped   = {};
  GROUPS.forEach(g => { grouped[g.key] = null; });
  decisions.forEach(d => { grouped[assignGroup(d)] = d; });

  function handleToggle(key) {
    if (loading) return;
    const next = openKey === key ? null : key;
    setOpenKey(next);
    if (next && grouped[next] && onHover) {
      onHover(getDecisionHighlight(grouped[next].id));
    } else if (!next && onHover) {
      onHover({});
    }
  }

  function handleSelect(decision) {
    if (loading || !decision) return;
    setOpenKey(null);
    if (onHover) onHover({});
    onDecide(decision);
  }

  function handleCustom() {
    if (!custom.trim() || loading) return;
    setOpenKey(null);
    if (onHover) onHover({});
    onDecide({ id:'custom', detail:custom.trim(), title:custom.trim(), investmentKey:null, category:'custom', moral:'gray' });
    setCustom('');
  }

  const m401k  = state.marcus401k || 325;
  const d401k  = state.dana401k   || 325;
  const match  = Math.round((m401k + d401k) * (state.employerMatchPct || 0.45));
  const total  = (m401k + d401k + match) * 3;

  return (
    <div style={{ padding: '14px 22px', borderTop: '1px solid var(--border)' }}>

      {/* Wildcard */}
      <WildcardRoll state={state} onApply={onWildcard} disabled={loading} />

      {/* Section label */}
      <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.58rem', color:'var(--text3)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom: 9 }}>
        Quarterly Decision — Select a category, then confirm your choice
      </div>

      {/* Five category cards */}
      <div style={{ display:'flex', flexDirection:'column', gap: 7, marginBottom: 12 }}>
        {GROUPS.map(g => {
          const decision   = grouped[g.key];
          const color      = g.color;
          const isOpen     = openKey === g.key;
          const available  = !!decision;
          const isWait     = g.key === 'wait';

          return (
            <div key={g.key} style={{
              border: `1px solid ${isOpen ? color : available ? 'var(--border2)' : 'var(--border)'}`,
              borderLeft: `3px solid ${available ? color : 'var(--border)'}`,
              borderRadius: 'var(--radius)',
              background: isOpen ? `${color}12` : isWait ? 'var(--bg2)' : 'var(--surface)',
              opacity: available ? 1 : 0.35,
              transition: 'all 0.18s ease',
              overflow: 'hidden',
            }}>
              {/* Header */}
              <button
                onClick={() => available && handleToggle(g.key)}
                disabled={loading || !available}
                style={{
                  width:'100%', background:'none', border:'none',
                  padding:'12px 16px', cursor: available && !loading ? 'pointer' : 'not-allowed',
                  display:'flex', alignItems:'center', justifyContent:'space-between', textAlign:'left',
                }}
              >
                <div style={{ display:'flex', alignItems:'center', gap: 12 }}>
                  <span style={{ fontSize:'1rem', color, lineHeight:1, flexShrink:0 }}>{g.icon}</span>
                  <div>
                    <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.8rem', fontWeight:500, color, letterSpacing:'0.03em' }}>
                      {g.label}
                    </div>
                    <div style={{ fontFamily:'var(--ff-body)', fontSize:'0.72rem', color:'var(--text3)', marginTop:1 }}>
                      {available ? g.sub : 'No option available this quarter'}
                    </div>
                  </div>
                </div>
                {available && (
                  <span style={{
                    fontFamily:'var(--ff-mono)', fontSize:'0.7rem', color: isOpen ? color : 'var(--text3)',
                    display:'inline-block', transition:'transform 0.2s',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  }}>▼</span>
                )}
              </button>

              {/* Revealed decision */}
              {isOpen && decision && (
                <div style={{ borderTop:`1px solid ${color}33`, padding:'12px 16px 14px', animation:'fadeIn 0.2s ease' }}>
                  <div style={{
                    background:'var(--bg2)', border:`1px solid ${color}44`,
                    borderRadius:'var(--radius)', padding:'12px 14px', marginBottom: 10,
                  }}>
                    <div style={{ display:'flex', gap: 9, alignItems:'flex-start' }}>
                      <span style={{ color: CATEGORY_COLORS[decision.category] || color, fontSize:'0.92rem', flexShrink:0, marginTop:2 }}>
                        {decision.icon}
                      </span>
                      <div>
                        <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.74rem', fontWeight:500, color: CATEGORY_COLORS[decision.category]||color, marginBottom:5, letterSpacing:'0.02em' }}>
                          {decision.title}
                        </div>
                        <div style={{ fontSize:'0.9rem', color: isWait ? 'var(--text3)' : 'var(--text)', lineHeight:1.6, fontStyle: isWait ? 'italic' : 'normal' }}>
                          {decision.detail}
                        </div>
                        {decision.investmentKey && (
                          <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--amber)', marginTop:6 }}>
                            ↳ You will choose the investment amount after confirming
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleSelect(decision)}
                    disabled={loading}
                    style={{
                      width:'100%',
                      background: isWait ? 'var(--bg3)' : `${color}20`,
                      border:`1px solid ${color}`,
                      borderRadius:'var(--radius)',
                      padding:'10px 16px',
                      fontFamily:'var(--ff-mono)', fontSize:'0.75rem', fontWeight:500, color,
                      cursor: loading ? 'not-allowed' : 'pointer',
                      letterSpacing:'0.05em', transition:'all 0.15s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = `${color}35`; }}
                    onMouseLeave={e => { e.currentTarget.style.background = isWait ? 'var(--bg3)' : `${color}20`; }}
                  >
                    {isWait ? 'Confirm — do nothing this quarter ○' : 'Confirm this decision →'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Custom input */}
      <div style={{ display:'flex', gap: 8 }}>
        <input
          value={custom}
          onChange={e => setCustom(e.target.value)}
          onKeyDown={e => { if (e.key==='Enter') handleCustom(); }}
          placeholder="Make your own decision — interpreted literally, consequences are real..."
          disabled={loading}
          style={{
            flex:1, background:'var(--surface)', border:'1px solid var(--border)',
            borderRadius:'var(--radius)', padding:'9px 14px',
            color:'var(--text)', fontFamily:'var(--ff-body)', fontSize:'0.88rem', outline:'none',
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--amber)'; }}
          onBlur={e => { e.target.style.borderColor = 'var(--border)'; }}
        />
        <button className="btn-ghost" onClick={handleCustom} disabled={loading || !custom.trim()}>
          Send ↗
        </button>
      </div>
      <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:'var(--text3)', marginTop:5, lineHeight:1.5 }}>
        Custom decisions are interpreted literally — off-grid, defaulting on loans, and illegal actions have real in-game consequences.
      </div>
    </div>
  );
}
