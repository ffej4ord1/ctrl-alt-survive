import React, { useState } from 'react';
import { ENTRY_STYLES, FAMILY_LOCATION } from '../lib/familyChronicle';

export default function FiveYearJourney({ state, chronicle }) {
  const [expanded, setExpanded] = useState(false);
  const loc = FAMILY_LOCATION;
  const turn = state.turnNumber || 0;
  const pct  = (turn / 20) * 100;

  const yearLabel  = ['2026','2027','2028','2029','2030'][(state.year||1)-1];
  const quarterLbl = ['Q1','Q2','Q3','Q4'][(state.quarter||1)-1];

  // Show last 8 entries when expanded, last 3 when collapsed
  const visible = expanded ? chronicle : chronicle.slice(-3);

  return (
    <div style={{ borderBottom: '1px solid var(--border)', background: 'var(--bg2)' }}>

      {/* Toggle header */}
      <button
        onClick={() => setExpanded(e => !e)}
        style={{
          width: '100%', background: 'none', border: 'none', cursor: 'pointer',
          padding: '9px 22px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--amber)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Five Year Journey
          </span>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)' }}>
            {loc.city}, {loc.state} · {quarterLbl} {yearLabel} · Turn {turn}/20
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Progress bar inline */}
          <div style={{ width: 80, height: 4, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
            <div style={{ height: '100%', background: 'var(--amber)', borderRadius: 2, width: `${pct}%`, transition: 'width 0.7s ease' }} />
          </div>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)' }}>
            {expanded ? '▲' : '▼'}
          </span>
        </div>
      </button>

      {/* Chronicle entries */}
      {chronicle.length > 0 && (
        <div style={{ padding: '0 22px 10px', animation: 'fadeIn 0.2s ease' }}>
          {visible.map((entry, i) => {
            const style = ENTRY_STYLES[entry.type] || ENTRY_STYLES.cost;
            return (
              <div key={i} style={{
                display: 'flex', gap: 8, alignItems: 'flex-start',
                padding: '5px 0',
                borderBottom: i < visible.length - 1 ? '1px solid var(--border)' : 'none',
                opacity: expanded ? 1 : (i === visible.length - 1 ? 1 : 0.65),
              }}>
                <span style={{
                  fontFamily: 'var(--ff-mono)', fontSize: '0.62rem',
                  color: style.color, flexShrink: 0, marginTop: 2, width: 14, textAlign: 'center',
                }}>
                  {style.icon}
                </span>
                <span style={{
                  fontFamily: 'var(--ff-body)', fontSize: '0.82rem',
                  color: style.color === 'var(--text3)' ? 'var(--text3)' : 'var(--text2)',
                  lineHeight: 1.5,
                  fontStyle: entry.type === 'family' ? 'italic' : 'normal',
                }}>
                  {entry.text}
                </span>
              </div>
            );
          })}

          {!expanded && chronicle.length > 3 && (
            <button
              onClick={e => { e.stopPropagation(); setExpanded(true); }}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: 'var(--ff-mono)', fontSize: '0.6rem',
                color: 'var(--text3)', marginTop: 4, padding: '2px 0',
              }}
            >
              + {chronicle.length - 3} more entries
            </button>
          )}
        </div>
      )}

      {chronicle.length === 0 && (
        <div style={{ padding: '0 22px 10px' }}>
          <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.7rem', color: 'var(--text3)', fontStyle: 'italic' }}>
            The Henderson family. {loc.street}, {loc.city}, {loc.state}. Marcus works at {loc.marcusWork}. Dana at {loc.danaWork}. The story begins.
          </p>
        </div>
      )}
    </div>
  );
}
