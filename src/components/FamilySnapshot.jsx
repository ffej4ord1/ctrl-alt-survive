import React, { useEffect, useState } from 'react';

// Auto-dismissing quarterly snapshot card
// Shows one large sentence + key metric changes
// Appears for 6 seconds after each turn resolves

export default function FamilySnapshot({ snapshot, onDismiss }) {
  const [visible,   setVisible]   = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [progress,  setProgress]  = useState(0);

  const DURATION = 7000; // 7 seconds

  useEffect(() => {
    if (!snapshot) return;
    const showT  = setTimeout(() => setVisible(true), 300);
    const progI  = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(progI); return 100; }
        return p + (100 / (DURATION / 100));
      });
    }, 100);
    const autoT  = setTimeout(() => handleDismiss(), DURATION);
    return () => { clearTimeout(showT); clearTimeout(autoT); clearInterval(progI); };
  }, [snapshot]);

  function handleDismiss() {
    if (dismissed) return;
    setDismissed(true);
    setTimeout(onDismiss, 350);
  }

  if (!snapshot) return null;

  return (
    <div
      onClick={handleDismiss}
      style={{
        position:'fixed', inset:0, zIndex:400,
        background:'rgba(0,0,0,0.85)',
        display:'flex', alignItems:'center', justifyContent:'center',
        padding:24, cursor:'pointer',
        opacity: dismissed?0:visible?1:0,
        transition:'opacity 0.35s ease',
      }}
    >
      <div style={{
        maxWidth:520, width:'100%',
        background:'var(--bg2)',
        border:'1px solid var(--border2)',
        borderRadius:14,
        overflow:'hidden',
        animation: visible&&!dismissed?'scalePop 0.35s ease':'none',
      }}>
        {/* Progress bar — auto-dismiss timer */}
        <div style={{ height:3, background:'var(--bg3)' }}>
          <div style={{
            height:'100%',
            background:'var(--amber)',
            width:`${progress}%`,
            transition:'width 0.1s linear',
          }} />
        </div>

        <div style={{ padding:'24px 28px 22px' }}>
          {/* Quarter label */}
          <div style={{
            fontFamily:'var(--ff-mono)', fontSize:'0.62rem',
            color:'var(--amber)', letterSpacing:'0.12em',
            textTransform:'uppercase', marginBottom:14,
          }}>
            {snapshot.quarterLabel}
          </div>

          {/* The main sentence — large, human, specific */}
          <p style={{
            fontFamily:'var(--ff-head)',
            fontSize:'clamp(1.1rem, 3vw, 1.4rem)',
            color:'var(--text)', lineHeight:1.4,
            marginBottom:18, fontStyle:'italic',
          }}>
            "{snapshot.sentence}"
          </p>

          {/* Who this is about */}
          {snapshot.subject && (
            <div style={{
              fontFamily:'var(--ff-mono)', fontSize:'0.65rem',
              color:'var(--text3)', marginBottom:14,
            }}>
              — {snapshot.subject}
            </div>
          )}

          {/* Key changes this quarter */}
          {snapshot.changes && snapshot.changes.length > 0 && (
            <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:14 }}>
              {snapshot.changes.map((ch, i) => (
                <span key={i} style={{
                  fontFamily:'var(--ff-mono)', fontSize:'0.62rem',
                  color: ch.good ? 'var(--green2)' : 'var(--red2)',
                  border:`1px solid ${ch.good?'var(--green2)':'var(--red2)'}`,
                  borderRadius:8, padding:'2px 9px',
                  background: ch.good?'#0a1a0a':'#1a0a0a',
                }}>
                  {ch.label}
                </span>
              ))}
            </div>
          )}

          <div style={{
            fontFamily:'var(--ff-mono)', fontSize:'0.58rem',
            color:'var(--text3)', textAlign:'right',
          }}>
            Tap anywhere to continue
          </div>
        </div>
      </div>
    </div>
  );
}

// Build a snapshot from game state and AI parsed output
export function buildSnapshot(state, prevState, parsed, quarterLabel) {
  const subjects = [];
  const changes  = [];

  // Pick the most important narrative sentence
  let sentence = parsed?.family_note || parsed?.narrative?.split('.')[0] || '';

  // Specific situation sentences based on state
  const marcusJob = state.marcusJobSecurity || 95;
  const danaJob   = state.danaJobSecurity   || 90;
  const stress    = state.familyStress      || 22;
  const savings   = state.savings           || 18400;

  // Dana school arc gets priority if something major happened
  if (state.schoolEventsSeen?.includes('bathroom_failure')) {
    sentence = sentence || 'One bathroom for 2,100 students. Dana filed another facilities request. The district said they are aware.';
  } else if (state.schoolEventsSeen?.includes('bus_routes_cut')) {
    sentence = sentence || '650 students lost their bus service this quarter. Dana doesn\'t know yet how many will just stop coming.';
  }

  // Subject line
  if (marcusJob < 60) {
    subjects.push('Marcus Henderson — Seminole County Water Authority');
  } else if (danaJob < 65) {
    subjects.push('Dana Henderson — Tuskawilla Middle School');
  } else if (stress > 65) {
    subjects.push('The Henderson family — Creekside Circle, Winter Springs');
  }

  // Key changes
  if (prevState) {
    const savDiff = Math.round(state.savings - prevState.savings);
    if (Math.abs(savDiff) >= 500) {
      changes.push({ label:`Savings ${savDiff>0?'+':''}$${savDiff.toLocaleString()}`, good:savDiff>0 });
    }
    const jobDiff = Math.round(marcusJob - (prevState.marcusJobSecurity||95));
    if (Math.abs(jobDiff) >= 5) {
      changes.push({ label:`Marcus job ${jobDiff>0?'+':''}${jobDiff}%`, good:jobDiff>0 });
    }
    const danaDiff = Math.round(danaJob - (prevState.danaJobSecurity||90));
    if (Math.abs(danaDiff) >= 5) {
      changes.push({ label:`Dana job ${danaDiff>0?'+':''}${danaDiff}%`, good:danaDiff>0 });
    }
    const stressDiff = Math.round(stress - (prevState.familyStress||22));
    if (Math.abs(stressDiff) >= 5) {
      changes.push({ label:`Stress ${stressDiff>0?'+':''}${stressDiff}%`, good:stressDiff<0 });
    }
  }

  if (!sentence) return null;

  return {
    quarterLabel,
    sentence: sentence.replace(/^"|"$/g,'').replace(/\.$/, ''),
    subject: subjects[0] || null,
    changes: changes.slice(0, 4),
  };
}
