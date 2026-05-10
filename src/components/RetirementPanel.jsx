import React, { useState } from 'react';
import { getRetirementHealth } from '../lib/gameState';

export default function RetirementPanel({ state }) {
  const [open, setOpen] = useState(false);
  const ret = getRetirementHealth(state);

  const m401k      = state.marcus401k    || 325;
  const d401k      = state.dana401k     || 325;
  const matchPct   = state.employerMatchPct || 0.45;
  const qtrMatch   = Math.round((m401k + d401k) * matchPct * 3);
  const qtrEmpl    = (m401k + d401k) * 3;
  const qtrTotal   = qtrEmpl + qtrMatch;

  // Header color — red if bad, amber if behind, green if okay
  const headerColor = ret.pct < 30 ? 'var(--red2)' : ret.pct < 60 ? 'var(--amber)' : 'var(--green2)';
  const headerBg    = ret.pct < 30 ? '#1a0606' : ret.pct < 60 ? '#1a1206' : '#061a0c';
  const borderColor = ret.pct < 30 ? 'var(--red2)' : ret.pct < 60 ? 'var(--amber)' : 'var(--green)';

  return (
    <div style={{ borderBottom: '1px solid var(--border)', background: headerBg }}>

      {/* Toggle header */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          width: '100%', background: 'none',
          border: 'none', cursor: 'pointer',
          padding: '9px 22px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          textAlign: 'left',
          borderLeft: `3px solid ${borderColor}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: headerColor, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Retirement
          </span>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.68rem', color: headerColor, fontWeight: 500 }}>
            ${Math.round(ret.balance).toLocaleString()}
          </span>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: headerColor, opacity: 0.8 }}>
            {ret.status}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)' }}>
            +${qtrTotal.toLocaleString()} this qtr
          </span>
          <span style={{
            fontFamily: 'var(--ff-mono)', fontSize: '0.62rem',
            color: headerColor,
            background: 'var(--surface)',
            border: `1px solid ${borderColor}`,
            borderRadius: 4, padding: '2px 9px',
            letterSpacing: '0.04em',
          }}>
            {open ? '▲ Close' : '▼ Retirement'}
          </span>
        </div>
      </button>

      {/* Expanded content */}
      {open && (
        <div style={{ padding: '8px 22px 14px', animation: 'fadeIn 0.22s ease', borderLeft: `3px solid ${borderColor}` }}>

          {/* This quarter contribution breakdown */}
          <div style={{
            background: '#061a0c', border: '1px solid var(--green)',
            borderRadius: 'var(--radius)', padding: '9px 14px', marginBottom: 12,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8,
          }}>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--green2)' }}>
              This quarter
            </span>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--green2)' }}>
                You ${qtrEmpl.toLocaleString()}
              </span>
              <span style={{ color: 'var(--text3)', fontFamily: 'var(--ff-mono)', fontSize: '0.65rem' }}>+</span>
              <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--green2)' }}>
                Employer ${qtrMatch.toLocaleString()} (45% match)
              </span>
              <span style={{ color: 'var(--text3)', fontFamily: 'var(--ff-mono)', fontSize: '0.65rem' }}>=</span>
              <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: 'var(--green2)', fontWeight: 500 }}>
                +${qtrTotal.toLocaleString()} to 401k
              </span>
            </div>
          </div>

          {/* Retirement health assessment */}
          <div style={{
            background: headerBg,
            border: `1px solid ${borderColor}44`,
            borderLeft: `3px solid ${headerColor}`,
            borderRadius: 'var(--radius)', padding: '12px 14px',
          }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: headerColor, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
              Retirement Health — Marcus, age {state.marcusAge || 46}
            </div>

            {/* Progress bar */}
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)' }}>
                  Current: ${Math.round(ret.balance).toLocaleString()}
                </span>
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: headerColor }}>
                  {ret.pct}% of target
                </span>
                <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)' }}>
                  Target: ${ret.targetGross.toLocaleString()}
                </span>
              </div>
              <div style={{ height: 6, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 3,
                  width: `${Math.min(100, ret.pct)}%`,
                  background: headerColor,
                  transition: 'width 0.7s ease',
                }} />
              </div>
            </div>

            {/* Key numbers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {[
                { label: 'Years to retire', value: `${ret.yearsToRetire} yrs`, note: 'at age 65' },
                { label: 'Funding gap',     value: ret.gap > 0 ? `-$${Math.round(ret.gap/1000)}K` : 'On track', note: ret.gap > 0 ? 'behind target' : '' },
                { label: 'Status',          value: ret.status, note: '' },
              ].map((item,i) => (
                <div key={i} style={{ background: 'var(--bg2)', borderRadius: 6, padding: '7px 10px' }}>
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.56rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 3 }}>
                    {item.label}
                  </div>
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.82rem', color: headerColor, fontWeight: 500 }}>
                    {item.value}
                  </div>
                  {item.note && <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.55rem', color: 'var(--text3)', marginTop: 2 }}>{item.note}</div>}
                </div>
              ))}
            </div>

            {/* Warning if underfunded */}
            {ret.pct < 50 && (
              <div style={{
                marginTop: 10, padding: '8px 12px',
                background: ret.pct < 30 ? '#200808' : '#1a1006',
                border: `1px solid ${headerColor}`,
                borderRadius: 6,
                fontFamily: 'var(--ff-body)', fontSize: '0.82rem',
                color: 'var(--text2)', lineHeight: 1.6,
                fontStyle: 'italic',
              }}>
                {ret.pct < 20
                  ? `At ${state.marcusAge||46}, Marcus has ${ret.yearsToRetire} years to close a $${Math.round(ret.gap).toLocaleString()} gap. Without significant increases to contributions or a dramatic change in circumstances, retirement at 65 may not be financially viable.`
                  : ret.pct < 35
                  ? `Marcus is significantly underfunded for his age. The standard target for age ${state.marcusAge||46} is ${Math.round(ret.targetGross/1000*state.marcusAge/80)}x salary saved. He is at ${ret.pct}% of that target. This needs attention now, not in Year 4.`
                  : `Marcus is behind the standard retirement savings curve for his age. The gap is manageable with consistent contributions but not if this trajectory continues.`
                }
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
