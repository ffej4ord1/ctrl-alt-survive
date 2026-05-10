import React, { useState } from 'react';
import { OFF_GRID_SCENARIOS, getOffGridConsequences } from '../lib/offGrid';

export default function OffGridModal({ onConfirm, onCancel, state }) {
  const [step, setStep] = useState(1); // 1=warning, 2=scenario, 3=confirm
  const [chosen, setChosen] = useState(null);

  const net = chosen ? getOffGridConsequences(OFF_GRID_SCENARIOS[chosen]) : null;
  const scenario = chosen ? OFF_GRID_SCENARIOS[chosen] : null;

  const newMarcus = net ? Math.max(0, state.marcusIncome + net.marcusIncomeChange) : 0;
  const newDana   = net ? 0 : 0;
  const newMortgage = 0;
  const newGrocery  = net ? Math.max(200, state.groceries + net.groceryChange) : 0;
  const newMonthlyTotal = newMarcus + (net?.incomeReplacement||0) - newGrocery - 80;

  return (
    <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.88)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200, padding:20, animation:'fadeIn 0.25s ease' }}>
      <div className="card" style={{ maxWidth:500, width:'100%', maxHeight:'90vh', overflowY:'auto' }}>

        {step === 1 && (
          <>
            <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:'var(--red2)', letterSpacing:'0.15em', marginBottom:14 }}>⚑ RADICAL DECISION — READ CAREFULLY</div>
            <h3 style={{ fontFamily:'var(--ff-head)', fontSize:'1.4rem', marginBottom:16, color:'var(--text)', lineHeight:1.3 }}>
              Moving the family off-grid
            </h3>
            <div style={{ fontSize:'0.95rem', color:'var(--text2)', lineHeight:1.7, marginBottom:18 }}>
              <p style={{ marginBottom:10 }}>This is not a vacation. This is leaving the economy entirely. Here is what happens immediately:</p>
              <ul style={{ paddingLeft:20, display:'flex', flexDirection:'column', gap:6 }}>
                <li style={{ color:'var(--red2)' }}>Dana loses her job. $4,320/mo income: gone.</li>
                <li style={{ color:'var(--red2)' }}>Marcus's water company job: gone.</li>
                <li style={{ color:'var(--red2)' }}>No health insurance. No healthcare access. Any illness or injury is a life-or-death situation.</li>
                <li style={{ color:'var(--amber)' }}>No mortgage — but you sell the house and whatever equity you have becomes your survival fund.</li>
                <li style={{ color:'var(--amber)' }}>Tyler ({state.tylerAge||16}) and Aiden ({state.aidenAge||13}) leave their schools permanently.</li>
                <li style={{ color:'var(--text2)' }}>You must choose how you survive. The choice you make determines your food, income, and risk.</li>
              </ul>
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <button className="btn-primary" onClick={()=>setStep(2)} style={{ flex:1, background:'var(--rust)', fontSize:'0.8rem' }}>
                I understand — choose survival method
              </button>
              <button className="btn-ghost" onClick={onCancel} style={{ flex:1 }}>Cancel</button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:'var(--amber)', letterSpacing:'0.12em', marginBottom:14 }}>How will the family survive?</div>
            <h3 style={{ fontFamily:'var(--ff-head)', fontSize:'1.2rem', marginBottom:16, color:'var(--text)' }}>Choose your survival method</h3>
            <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:16 }}>
              {Object.entries(OFF_GRID_SCENARIOS).map(([key, sc]) => (
                <button
                  key={key}
                  onClick={() => { setChosen(key); setStep(3); }}
                  style={{
                    background: chosen===key ? 'var(--amber-dim)' : 'var(--surface)',
                    border: `1px solid ${chosen===key?'var(--amber)':'var(--border)'}`,
                    borderRadius: 'var(--radius)', padding:'14px 16px', textAlign:'left', cursor:'pointer',
                  }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor='var(--amber)'; e.currentTarget.style.background='var(--amber-dim)'; }}
                  onMouseLeave={e=>{ if(chosen!==key){e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.background='var(--surface)';} }}
                >
                  <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.78rem', color:'var(--amber)', marginBottom:4, fontWeight:500 }}>{sc.label}</div>
                  <div style={{ fontSize:'0.85rem', color:'var(--text2)', lineHeight:1.5 }}>{sc.description}</div>
                  <div style={{ display:'flex', gap:12, marginTop:6 }}>
                    <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.68rem', color:sc.incomeReplacement>0?'var(--green2)':'var(--red2)' }}>
                      Income: {sc.incomeReplacement>0?`$${sc.incomeReplacement}/mo`:'None'}
                    </span>
                    <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.68rem', color: sc.healthRisk>0.1?'var(--red2)':'var(--amber)' }}>
                      Health risk: {Math.round(sc.healthRisk*100)}%/quarter
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <button className="btn-ghost" onClick={()=>setStep(1)} style={{ width:'100%', textAlign:'center' }}>← Back</button>
          </>
        )}

        {step === 3 && chosen && scenario && (
          <>
            <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', color:'var(--amber)', letterSpacing:'0.12em', marginBottom:14 }}>FINAL CONFIRMATION</div>
            <h3 style={{ fontFamily:'var(--ff-head)', fontSize:'1.2rem', marginBottom:16, color:'var(--text)' }}>
              {scenario.label} — the numbers
            </h3>
            <div style={{ background:'var(--bg3)', border:'1px solid var(--border)', borderRadius:'var(--radius)', padding:'14px 16px', marginBottom:16 }}>
              {[
                { label:'House equity realized', value:`+$${Math.max(0,(state.homeValue||285000)-(state.mortgageBalance||187000)).toLocaleString()}`, color:'var(--green2)' },
                { label:'Moving & setup costs',  value:`-$15,000`, color:'var(--red2)' },
                { label:'Net savings change',    value:`+$${Math.max(0,(state.homeValue||285000)-(state.mortgageBalance||187000)-15000).toLocaleString()}`, color:'var(--green2)' },
                null,
                { label:'Marcus income',   value:`$${scenario.incomeReplacement||0}/mo`, color:(scenario.incomeReplacement||0)>1500?'var(--amber)':'var(--red2)' },
                { label:'Dana income',     value:'$0/mo — job gone', color:'var(--red2)' },
                null,
                { label:'Mortgage',        value:'$0 — house sold', color:'var(--green2)' },
                { label:'Car loans',       value:'$250/mo — one car', color:'var(--green2)' },
                { label:'Car insurance',   value:'$110/mo — minimum', color:'var(--green2)' },
                { label:'Home insurance',  value:'$0 — no house', color:'var(--green2)' },
                { label:'Electricity',     value:'$0 — no house', color:'var(--green2)' },
                { label:'Water & garbage', value:'$0 — no house', color:'var(--green2)' },
                { label:'Gas & fuel',      value:'$160/mo — one car', color:'var(--green2)' },
                { label:'Food',            value:`$${scenario==='farming'?300:scenario==='hunting'?400:scenario==='community'?500:700}/mo`, color:'var(--amber)' },
                { label:'Healthcare',      value:'NONE — life risk', color:'var(--red2)' },
              ].map((row,i) => row === null
                ? <div key={i} style={{ borderTop:'1px solid var(--border)', margin:'8px 0' }} />
                : (
                  <div key={i} style={{ display:'flex', justifyContent:'space-between', marginBottom:5, fontFamily:'var(--ff-mono)', fontSize:'0.75rem' }}>
                    <span style={{ color:'var(--text3)' }}>{row.label}</span>
                    <span style={{ color:row.color, fontWeight:500 }}>{row.value}</span>
                  </div>
                )
              )}
            </div>
            <div style={{ background:'var(--red-dim)', border:'1px solid var(--red2)', borderRadius:'var(--radius)', padding:'12px 14px', marginBottom:16, fontSize:'0.85rem', color:'var(--text2)', lineHeight:1.6 }}>
              No healthcare means any serious illness or injury is a potential death event for any family member. A broken bone. An infected cut. An allergic reaction. Appendicitis. Any of these becomes a crisis.
            </div>
            <div style={{ display:'flex', gap:10 }}>
              <button
                className="btn-primary"
                onClick={() => onConfirm({ scenario: chosen, ...getOffGridConsequences(scenario) })}
                style={{ flex:1, background:'var(--rust)', fontSize:'0.8rem' }}
              >
                Move the family off-grid
              </button>
              <button className="btn-ghost" onClick={()=>setStep(2)} style={{ flex:1 }}>← Back</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
