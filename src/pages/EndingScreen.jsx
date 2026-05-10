import React from 'react';
import { ENDINGS, scorePlaythrough, getMonthlyCashFlow, getCommunityComparison } from '../lib/gameState';

function Bar({ label, score, max=25 }) {
  const pct = Math.round((score/max)*100);
  return (
    <div style={{ marginBottom:10 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4, fontFamily:'var(--ff-mono)', fontSize:'0.68rem' }}>
        <span style={{ color:'var(--text2)' }}>{label}</span>
        <span style={{ color:'var(--amber)' }}>{score} / {max}</span>
      </div>
      <div style={{ height:4, background:'var(--bg3)', borderRadius:2, overflow:'hidden' }}>
        <div style={{ height:'100%', borderRadius:2, width:`${pct}%`, background: pct>66?'var(--green2)':pct>33?'var(--amber)':'var(--red2)', transition:'width 1s ease' }} />
      </div>
    </div>
  );
}

export default function EndingScreen({ state, onPlayAgain }) {
  if (!state) return null;
  const ending = ENDINGS[state.currentEnding] || ENDINGS.surviving;
  const total  = scorePlaythrough(state);
  const comp   = getCommunityComparison(state);

  const financialScore = state.savings>=60000?25:state.savings>=30000?18:state.savings>=10000?10:state.savings>=3000?5:0;
  const careerScore    = Math.round(((state.marcusJobSecurity+state.danaJobSecurity)/2)/4);
  const wellbeingScore = Math.round((100-state.familyStress)/5);
  const homeScore      = Math.round((100-state.houseStress)*0.15);
  const agiScore       = state.agiDisruption<60?15:state.agiDisruption<75?8:3;

  const alive = [state.marcusAlive,state.danaAlive,state.tylerAlive,state.aidenAlive].filter(Boolean).length;

  return (
    <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'40px 24px', maxWidth:640, margin:'0 auto' }}>

      {/* Ending badge */}
      <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', letterSpacing:'0.18em', color:ending.color, textTransform:'uppercase', marginBottom:16, border:`1px solid ${ending.color}`, padding:'4px 16px', borderRadius:20 }}>
        {ending.icon} {ending.title} — Year 5 Complete
      </div>

      <h1 style={{ fontFamily:'var(--ff-head)', fontSize:'clamp(2rem,6vw,3.2rem)', textAlign:'center', marginBottom:12, color:ending.color }}>
        The Henderson Family
      </h1>

      <p style={{ textAlign:'center', color:'var(--text2)', fontSize:'0.98rem', lineHeight:1.65, marginBottom:16, maxWidth:460, fontStyle:'italic' }}>
        {ending.subtitle}
      </p>

      {/* Deaths */}
      {alive < 4 && (
        <div style={{ background:'var(--red-dim, #1A0505)', border:'1px solid var(--red2)', borderRadius:8, padding:'10px 16px', marginBottom:20, textAlign:'center', fontFamily:'var(--ff-mono)', fontSize:'0.75rem', color:'var(--red2)' }}>
          {4-alive} family member{4-alive>1?'s':''} did not survive the five years.
        </div>
      )}

      {/* Stats grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, width:'100%', marginBottom:24 }}>
        {[
          { label:'Final savings',  value:`$${Math.round(state.savings).toLocaleString()}`,   good:state.savings>30000, bad:state.savings<5000 },
          { label:'Family stress',  value:`${Math.round(state.familyStress)}%`,                good:state.familyStress<35, bad:state.familyStress>70 },
          { label:'Overall score',  value:`${total} / 100`,                                    good:total>=60, bad:total<30 },
          { label:'Community rank', value:comp.label,                                          good:comp.pct>=110, bad:comp.pct<70 },
          { label:'Marcus age',     value:`${state.marcusAge||51}`,                            good:true, bad:false },
          { label:'Tyler age',      value:`${state.tylerAge||21}`,                             good:true, bad:false },
        ].map((s,i) => (
          <div key={i} className="card" style={{ textAlign:'center' }}>
            <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.58rem', color:'var(--text3)', letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:5 }}>{s.label}</div>
            <div style={{ fontFamily:'var(--ff-mono)', fontSize:'1rem', fontWeight:500, color:s.bad?'var(--red2)':s.good?'var(--green2)':'var(--amber)' }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Report card */}
      <div className="card" style={{ width:'100%', marginBottom:28 }}>
        <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--text3)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:14 }}>Five-Year Report Card</div>
        <Bar label="Financial resilience" score={financialScore} max={25} />
        <Bar label="Career adaptability"  score={careerScore}    max={25} />
        <Bar label="Family wellbeing"     score={wellbeingScore} max={20} />
        <Bar label="Home & assets"        score={homeScore}      max={15} />
        <Bar label="AGI readiness"        score={agiScore}       max={15} />
        <div style={{ borderTop:'1px solid var(--border)', marginTop:12, paddingTop:10, display:'flex', justifyContent:'space-between', fontFamily:'var(--ff-mono)', fontSize:'0.72rem' }}>
          <span style={{ color:'var(--text3)' }}>Total</span>
          <span style={{ color:'var(--amber)', fontWeight:500 }}>{total} / 100</span>
        </div>
      </div>

      <button className="btn-primary" onClick={onPlayAgain} style={{ marginBottom:12 }}>
        Play Again
      </button>
      <p style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--text3)', textAlign:'center', letterSpacing:'0.04em' }}>
        Try different decisions, a different profile, or the Custom Character builder
      </p>
    </div>
  );
}
