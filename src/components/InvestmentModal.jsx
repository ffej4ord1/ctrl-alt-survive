import React from 'react';
import { INVESTMENT_PROMPTS } from '../lib/decisions';

export default function InvestmentModal({ investmentKey, onConfirm, onSkip, savings }) {
  const prompt = INVESTMENT_PROMPTS[investmentKey];
  if (!prompt) { onSkip(); return null; }

  return (
    <div style={{
      position:'absolute', inset:0, background:'rgba(0,0,0,0.75)',
      display:'flex', alignItems:'center', justifyContent:'center',
      zIndex:100, padding:24,
    }}>
      <div className="card" style={{ maxWidth:440, width:'100%', animation:'fadeIn 0.25s ease' }}>
        <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:'var(--amber)', letterSpacing:'0.12em', textTransform:'uppercase', marginBottom:12 }}>
          Investment Decision
        </div>
        <h3 style={{ fontFamily:'var(--ff-head)', fontSize:'1.15rem', marginBottom:8, lineHeight:1.3 }}>
          {prompt.label}
        </h3>
        <p style={{ fontSize:'0.82rem', color:'var(--text3)', marginBottom:20, fontFamily:'var(--ff-mono)' }}>
          Current savings: ${Math.round(savings).toLocaleString()}
        </p>

        <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16 }}>
          {prompt.options.map((opt, i) => {
            const canAfford = savings >= opt.amount;
            return (
              <button
                key={i}
                onClick={() => canAfford && onConfirm(opt)}
                disabled={!canAfford}
                style={{
                  background: canAfford ? 'var(--surface)' : 'var(--bg3)',
                  border: `1px solid ${canAfford ? 'var(--border2)' : 'var(--border)'}`,
                  borderRadius:'var(--radius)',
                  padding:'12px 16px',
                  textAlign:'left',
                  cursor: canAfford ? 'pointer' : 'not-allowed',
                  opacity: canAfford ? 1 : 0.4,
                  transition:'all 0.15s',
                }}
                onMouseEnter={e => { if (canAfford) e.currentTarget.style.borderColor='var(--amber)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = canAfford ? 'var(--border2)' : 'var(--border)'; }}
              >
                <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.78rem', color: canAfford ? 'var(--amber)' : 'var(--text3)', marginBottom:4 }}>
                  {opt.label}
                </div>
                {opt.monthlyOffset && (
                  <div style={{ fontSize:'0.72rem', color:'var(--green2)' }}>
                    Saves ${Math.abs(opt.monthlyOffset)}/month permanently
                  </div>
                )}
                {opt.insuranceSave && (
                  <div style={{ fontSize:'0.72rem', color:'var(--green2)' }}>
                    Reduces insurance by ${opt.insuranceSave}/month
                  </div>
                )}
                {opt.jobBoost && (
                  <div style={{ fontSize:'0.72rem', color:'var(--amber)' }}>
                    Job security +{opt.jobBoost}%
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button className="btn-ghost" onClick={onSkip} style={{ width:'100%', textAlign:'center' }}>
          Proceed without investing
        </button>
      </div>
    </div>
  );
}
