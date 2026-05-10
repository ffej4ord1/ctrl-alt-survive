import React, { useState } from 'react';
import { rollWildcard, applyWildcardOutcome, applyForkChoice } from '../lib/wildcard';

function Die({ value, rolling }) {
  const faces = ['','⚀','⚁','⚂','⚃','⚄','⚅'];
  return (
    <div style={{
      width:52, height:52, background:'var(--surface)',
      border:'2px solid var(--border2)', borderRadius:10,
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize:'2rem',
      animation: rolling?'pulse 0.15s ease-in-out infinite':'scalePop 0.3s ease',
      userSelect:'none',
    }}>
      {rolling ? '🎲' : faces[value]||'⚀'}
    </div>
  );
}

export default function WildcardRoll({ state, onApply, disabled }) {
  const [phase,   setPhase]   = useState('idle');
  const [rolling, setRolling] = useState(false);
  const [result,  setResult]  = useState(null);
  const [dieVal,  setDieVal]  = useState(null);
  const alreadyRolled = state.wildcardThisQtr;

  function handleRoll() {
    if (disabled || alreadyRolled) return;
    setRolling(true); setPhase('rolling');
    const r = rollWildcard(state);
    setTimeout(() => {
      setRolling(false); setDieVal(r.roll); setResult(r);
      setPhase(r.type==='fork'?'fork':'result');
    }, 1200);
  }

  function handleDoNothing() {
    if (disabled || alreadyRolled) return;
    // Apply small passive negative — world moved on while family held still
    const newState = {
      ...state,
      wildcardRolls: (state.wildcardRolls||0) + 1,
      wildcardThisQtr: true,
      wildcardLog: [...(state.wildcardLog||[]), 'do_nothing'],
      agiDisruption: Math.min(100, (state.agiDisruption||12) + 1),
    };
    const doNothingResult = {
      type: 'nothing',
      outcome: {
        headline: state.year <= 1 ? 'The Hendersons held their ground — nothing unexpected this quarter'
                : state.year <= 2 ? 'Another quarter without a surprise — the calm may not last'
                : state.year <= 3 ? 'The family held position — the world kept moving anyway'
                : 'Do nothing — the trajectory continues unchanged',
        desc: state.year <= 1
          ? 'No random event this quarter. The family kept their heads down. The AGI disruption meter climbed one more point while they weren\'t looking.'
          : state.year <= 2
          ? 'Nothing unexpected — this quarter. The pressure meters rose quietly in the background. The window for easy choices narrowed by one more quarter.'
          : 'The family chose not to face the uncertainty this quarter. The world did not wait.',
        flavor: state.year <= 2
          ? 'Sometimes the right move is to do nothing. Sometimes it only feels that way.'
          : 'At this stage, doing nothing is a decision with visible consequences.',
      },
    };
    onApply(newState, doNothingResult);
    setPhase('done');
  }

  function handleAccept() {
    const newState = applyWildcardOutcome(state, result.outcome);
    onApply(newState, result);
    setPhase('done');
  }

  function handleForkChoice(key) {
    const newState = applyForkChoice(state, result.outcome, key);
    onApply(newState, { ...result, chosenKey: key });
    setPhase('done');
  }

  const rollColor = dieVal
    ? dieVal<=2?'var(--red2)':dieVal>=5?'var(--green2)':'var(--amber)'
    : 'var(--text3)';

  return (
    <div style={{
      background:'var(--bg2)',
      border:`1px solid ${alreadyRolled?'var(--border)':'var(--border2)'}`,
      borderRadius:'var(--radius-lg)',
      padding:'12px 16px',
      marginBottom:12,
    }}>
      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: phase==='idle'&&!alreadyRolled ? 0 : 10 }}>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.68rem', color:'var(--amber)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:2 }}>
            This Quarter's Uncertainty
          </div>
          <div style={{ fontFamily:'var(--ff-body)', fontSize:'0.76rem', color:'var(--text3)' }}>
            {alreadyRolled
              ? 'Resolved this quarter'
              : 'Every quarter brings something unexpected. Face it or hold position.'}
          </div>
        </div>
        {!alreadyRolled && (
          <div style={{ display:'flex', alignItems:'center', gap:6, marginLeft:12 }}>
            {/* Roll button */}
            <button
              onClick={handleRoll}
              disabled={disabled || phase!=='idle'}
              style={{
                background:'var(--amber-dim,#3a2010)',
                border:'1px solid var(--amber)',
                borderRadius:'var(--radius)',
                padding:'7px 14px',
                fontFamily:'var(--ff-mono)', fontSize:'0.7rem',
                color:'var(--amber)', cursor: disabled||phase!=='idle'?'not-allowed':'pointer',
                opacity: disabled||phase!=='idle'?0.5:1,
                letterSpacing:'0.04em',
                whiteSpace:'nowrap',
              }}
            >
              Roll — face it
            </button>
            {/* Do Nothing button */}
            <button
              onClick={handleDoNothing}
              disabled={disabled || phase!=='idle'}
              style={{
                background:'var(--bg3)',
                border:'1px solid var(--border2)',
                borderRadius:'var(--radius)',
                padding:'7px 14px',
                fontFamily:'var(--ff-mono)', fontSize:'0.7rem',
                color:'var(--text3)', cursor: disabled||phase!=='idle'?'not-allowed':'pointer',
                opacity: disabled||phase!=='idle'?0.5:1,
                letterSpacing:'0.04em',
                whiteSpace:'nowrap',
              }}
            >
              Do Nothing
            </button>
          </div>
        )}
        {alreadyRolled && (
          <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--text3)', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:10, padding:'2px 9px' }}>
            {state.wildcardRolls||0} total events
          </span>
        )}
      </div>

      {/* Rolling */}
      {phase==='rolling' && (
        <div style={{ display:'flex', alignItems:'center', gap:14, paddingTop:6 }}>
          <Die value={1} rolling={true} />
          <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.78rem', color:'var(--text3)', animation:'pulse 0.6s ease infinite' }}>Rolling...</span>
        </div>
      )}

      {/* Result */}
      {phase==='result' && result && (
        <div style={{ animation:'fadeIn 0.3s ease' }}>
          <div style={{ display:'flex', gap:14, alignItems:'flex-start', marginBottom:12 }}>
            <Die value={dieVal} rolling={false} />
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:rollColor, letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>
                {result.type==='bad'?'⚑ Bad luck':'◈ Good fortune'} — Roll {dieVal}
              </div>
              <div style={{ fontFamily:'var(--ff-body)', fontSize:'0.95rem', color:'var(--text)', fontWeight:600, marginBottom:4 }}>
                {result.outcome.headline}
              </div>
              <div style={{ fontSize:'0.88rem', color:'var(--text2)', lineHeight:1.55, marginBottom:5 }}>
                {result.outcome.desc}
              </div>
              {result.outcome.flavor && (
                <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.7rem', color:'var(--text3)', fontStyle:'italic' }}>
                  {result.outcome.flavor}
                </div>
              )}
            </div>
          </div>
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:10 }}>
            {result.outcome.savingsChange && result.outcome.savingsChange!==0 && (
              <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:result.outcome.savingsChange>0?'var(--green2)':'var(--red2)', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, padding:'2px 9px' }}>
                Savings {result.outcome.savingsChange>0?'+':''}${result.outcome.savingsChange.toLocaleString()}
              </span>
            )}
            {result.outcome.stressChange && result.outcome.stressChange!==0 && (
              <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:result.outcome.stressChange<0?'var(--green2)':'var(--red2)', background:'var(--surface)', border:'1px solid var(--border)', borderRadius:8, padding:'2px 9px' }}>
                Stress {result.outcome.stressChange>0?'+':''}{result.outcome.stressChange}%
              </span>
            )}
          </div>
          <button className="btn-primary" onClick={handleAccept} style={{ fontSize:'0.78rem', padding:'9px 22px' }}>
            Accept outcome
          </button>
        </div>
      )}

      {/* Fork */}
      {phase==='fork' && result && (
        <div style={{ animation:'fadeIn 0.3s ease' }}>
          <div style={{ display:'flex', gap:14, alignItems:'flex-start', marginBottom:14 }}>
            <Die value={dieVal} rolling={false} />
            <div>
              <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--amber)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:4 }}>
                A choice — Roll {dieVal}
              </div>
              <div style={{ fontFamily:'var(--ff-body)', fontSize:'0.95rem', color:'var(--text)', fontWeight:600, marginBottom:4 }}>
                {result.outcome.headline}
              </div>
              <div style={{ fontSize:'0.88rem', color:'var(--text2)', lineHeight:1.55 }}>
                {result.outcome.desc}
              </div>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:9 }}>
            {['optionA','optionB'].map(key => {
              const opt = result.outcome[key];
              return (
                <button key={key} onClick={()=>handleForkChoice(key)} style={{
                  background:'var(--surface)', border:'1px solid var(--border2)',
                  borderRadius:'var(--radius)', padding:'12px 14px',
                  textAlign:'left', cursor:'pointer', transition:'all 0.14s',
                }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--amber)';e.currentTarget.style.background='var(--amber-dim,#3a2010)';}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border2)';e.currentTarget.style.background='var(--surface)';}}>
                  <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.72rem', color:'var(--amber)', marginBottom:4, fontWeight:500 }}>
                    {opt.icon} {opt.label}
                  </div>
                  <div style={{ fontSize:'0.82rem', color:'var(--text2)', lineHeight:1.45, marginBottom:5 }}>{opt.outcome}</div>
                  <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:'var(--text3)', fontStyle:'italic' }}>{opt.flavor}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Do Nothing result */}
      {phase==='done' && result?.type==='nothing' && (
        <div style={{ animation:'fadeIn 0.25s ease' }}>
          <div style={{ fontFamily:'var(--ff-body)', fontSize:'0.85rem', color:'var(--text3)', fontStyle:'italic', lineHeight:1.6 }}>
            {result.outcome.desc}
          </div>
        </div>
      )}

      {phase==='done' && result?.type!=='nothing' && (
        <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.7rem', color:'var(--text3)', fontStyle:'italic', paddingTop:4 }}>
          Uncertainty resolved. Make your quarterly decision below.
        </div>
      )}
    </div>
  );
}
