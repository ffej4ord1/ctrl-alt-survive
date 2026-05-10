import React from 'react';
import {
  getMonthlyCashFlow, getAGILabel, cashFlowClass, jobClass, getQuarterLabel
} from '../lib/gameState';
import {
  getFuelPrice, getWaterAvailability, getStormSeverity,
  getHeatIndexDays, getFoodCostIndex, getSocialCohesion
} from '../lib/worldPressure';

function fmt$(n) { return (n<0?'-$':'$') + Math.abs(Math.round(n)).toLocaleString(); }
function pct(n)  { return Math.round(n) + '%'; }

function Delta({ v, unit }) {
  if (!v || v === 0) return null;
  const pos = v > 0;
  return (
    <span style={{
      fontFamily: 'var(--ff-mono)', fontSize: '0.58rem',
      color: pos ? 'var(--green2)' : 'var(--red2)',
      marginLeft: 5, animation: 'fadeIn 0.3s ease',
    }}>
      {pos ? '+' : ''}{v}{unit||''}
    </span>
  );
}

// AGI clickable label with tooltip
function AGILabel() {
  const [show, setShow] = React.useState(false);
  return (
    <div style={{ position:'relative', display:'inline-block' }}>
      <button
        onClick={() => setShow(s => !s)}
        style={{
          background:'none', border:'none', cursor:'pointer',
          fontFamily:'var(--ff-mono)', fontSize:'0.62rem',
          color:'var(--text3)', padding:0,
          textDecoration:'underline dotted', textUnderlineOffset:'3px',
        }}
      >
        AI/AGI
      </button>
      {show && (
        <div onClick={() => setShow(false)} style={{
          position:'absolute', top:'120%', right:0,
          background:'var(--bg2)', border:'1px solid var(--border2)',
          borderRadius:'var(--radius-lg)', padding:'14px 16px',
          width:300, zIndex:50, animation:'fadeIn 0.2s ease',
          boxShadow:'0 4px 24px rgba(0,0,0,0.5)',
        }}>
          <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--amber)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:10 }}>
            What does this mean?
          </div>
          <div style={{ marginBottom:10 }}>
            <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.75rem', color:'var(--amber)', fontWeight:500 }}>AI</span>
            <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.68rem', color:'var(--text3)', marginLeft:4 }}>Artificial Intelligence</span>
            <p style={{ fontSize:'0.82rem', color:'var(--text2)', lineHeight:1.55, marginTop:4 }}>
              Software that performs tasks normally requiring human intelligence — writing, analysis, decisions, pattern recognition.
            </p>
          </div>
          <div style={{ borderTop:'1px solid var(--border)', paddingTop:10 }}>
            <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.75rem', color:'var(--amber)', fontWeight:500 }}>AGI</span>
            <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.68rem', color:'var(--text3)', marginLeft:4 }}>Artificial General Intelligence</span>
            <p style={{ fontSize:'0.82rem', color:'var(--text2)', lineHeight:1.55, marginTop:4 }}>
              An AI capable of any intellectual task a human can perform — not one skill, but all of them. Once achieved, it can improve itself and operate without human supervision.
            </p>
            <p style={{ fontSize:'0.82rem', color:'var(--text3)', lineHeight:1.55, marginTop:6, fontStyle:'italic' }}>
              In this game, the AI/AGI Disruption meter tracks how deeply this technology has restructured the economy around your family.
            </p>
          </div>
          <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:'var(--text3)', marginTop:10, textAlign:'right' }}>
            Click anywhere to close
          </div>
        </div>
      )}
    </div>
  );
}

// World pressure metric row with delta indicator
function PressureRow({ label, display, color, status, delta, deltaUnit, isFirst }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', justifyContent:'space-between',
      padding:'3px 0',
      borderTop: isFirst ? 'none' : '1px solid var(--border)',
    }}>
      <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:'var(--text3)', minWidth:90 }}>{label}</span>
      <div style={{ display:'flex', alignItems:'center', gap:6, flex:1, justifyContent:'flex-end' }}>
        {delta !== undefined && delta !== 0 && (
          <span style={{
            fontFamily:'var(--ff-mono)', fontSize:'0.58rem',
            color: delta > 0 ? 'var(--red2)' : 'var(--green2)',
            background: delta > 0 ? '#1f0808' : '#0a1a0a',
            border: `1px solid ${delta > 0 ? 'var(--red2)' : 'var(--green2)'}`,
            borderRadius: 6, padding:'1px 5px',
            animation:'fadeIn 0.4s ease',
          }}>
            {delta > 0 ? '+' : ''}{delta}{deltaUnit||''}
          </span>
        )}
        <span style={{
          fontFamily:'var(--ff-mono)', fontSize:'0.7rem',
          color, fontWeight:500, minWidth:60, textAlign:'right',
        }}>
          {display}
        </span>
        <span style={{
          fontFamily:'var(--ff-mono)', fontSize:'0.58rem',
          color:'var(--text3)', minWidth:70, textAlign:'right',
        }}>
          {status}
        </span>
      </div>
    </div>
  );
}

// Classic AGI bar meter
function AGIMeter({ value }) {
  const color = value>75?'var(--red2)':value>50?'var(--amber2)':'var(--amber)';
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8 }}>
      <div style={{ width:76, height:4, background:'var(--bg3)', borderRadius:2, overflow:'hidden' }}>
        <div style={{ height:'100%', background:color, width:`${value}%`, transition:'width 0.7s ease' }} />
      </div>
      <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.62rem', color:value>55?'var(--amber2)':'var(--text3)' }}>
        {getAGILabel(value)}
      </span>
    </div>
  );
}

export default function Dashboard({ state, deltas={}, highlights={}, prevState }) {
  const cf     = getMonthlyCashFlow(state);
  const fuel   = getFuelPrice(state);
  const water  = getWaterAvailability(state);
  const storm  = getStormSeverity(state);
  const heat   = getHeatIndexDays(state);
  const food   = getFoodCostIndex(state);
  const social = getSocialCohesion(state);

  // Compute deltas vs previous state
  const pFuel  = prevState ? getFuelPrice(prevState).value      : null;
  const pWater = prevState ? getWaterAvailability(prevState).value : null;
  const pFood  = prevState ? getFoodCostIndex(prevState).value  : null;
  const pHeat  = prevState ? getHeatIndexDays(prevState).value  : null;

  const stats = [
    {
      key:'savings', label:'Savings',
      value:fmt$(state.savings), delta:deltas.savings,
      cls:state.savings>25000?'good':state.savings>6000?'warn':'bad',
    },
    {
      key:'cashflow', label:'Cash flow/mo',
      value:(cf>=0?'+':'')+fmt$(cf), delta:null,
      cls:cashFlowClass(cf),
      highlighted:highlights.cashflow,
    },
    {
      key:'retirementBalance', label:'401k balance',
      value:fmt$(state.retirementBalance||42000), delta:null,
      cls:(state.retirementBalance||42000)>50000?'good':(state.retirementBalance||42000)>20000?'warn':'bad',
    },
    {
      key:'familyStress', label:'Family stress',
      value:pct(state.familyStress), delta:deltas.familyStress?-deltas.familyStress:null,
      cls:state.familyStress>70?'bad':state.familyStress>45?'warn':'good',
      highlighted:highlights.stress,
    },
    {
      key:'jobs', label:'Job security',
      value:pct(Math.round((state.marcusJobSecurity+state.danaJobSecurity)/2)),
      delta:null,
      cls:jobClass((state.marcusJobSecurity+state.danaJobSecurity)/2),
    },
  ];

  return (
    <div style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)' }}>

      {/* Quarter + AGI bar */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'8px 22px', borderBottom:'1px solid var(--border)' }}>
        <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.72rem', color:'var(--amber)', letterSpacing:'0.08em' }}>
          {getQuarterLabel(state)}
        </span>
        <div style={{ display:'flex', alignItems:'center', gap:10 }}>
          <AGILabel />
          <AGIMeter value={state.agiDisruption||12} />
          <span style={{ background:'var(--surface)', border:'1px solid var(--border)', borderRadius:4, padding:'2px 8px', fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:'var(--text3)' }}>
            Score {Math.round(state.stabilityScore||680)}
          </span>
        </div>
      </div>

      {/* Five stat cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:1, borderBottom:'1px solid var(--border)' }}>
        {stats.map((s,i) => {
          const isHighlighted =
            (highlights.stats && highlights.stats.includes(s.key)) ||
            (s.key==='cashflow' && highlights.cashflow) ||
            (s.key==='familyStress' && highlights.stress);
          return (
            <div key={i} style={{
              padding:'10px 14px',
              background:isHighlighted?'rgba(224,144,64,0.12)':i%2===0?'var(--bg2)':'var(--bg3)',
              outline:isHighlighted?'1px solid var(--amber)':'none',
              transition:'all 0.2s ease',
            }}>
              <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.56rem', color:'var(--text3)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:3 }}>
                {s.label}
              </div>
              <div style={{ display:'flex', alignItems:'baseline' }}>
                <span style={{
                  fontFamily:'var(--ff-mono)', fontSize:'0.95rem', fontWeight:500,
                  color:s.cls==='good'?'var(--green2)':s.cls==='warn'?'var(--amber)':s.cls==='bad'?'var(--red2)':'var(--text)',
                }}>
                  {s.value}
                </span>
                {s.delta!==null && s.delta!==undefined && <Delta v={s.delta} />}
              </div>
            </div>
          );
        })}
      </div>

      {/* World pressure — specific priced metrics */}
      <div style={{ padding:'8px 22px 10px' }}>
        <div style={{ fontFamily:'var(--ff-mono)', fontSize:'0.56rem', color:'var(--text3)', letterSpacing:'0.1em', textTransform:'uppercase', marginBottom:6 }}>
          World Conditions
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 24px' }}>
          <div>
            <PressureRow
              label="Fuel price"
              display={fuel.display}
              color={fuel.color}
              status={fuel.status}
              delta={pFuel ? parseFloat((fuel.value-pFuel).toFixed(2)) : undefined}
              deltaUnit="/gal"
              isFirst={true}
            />
            <PressureRow
              label="Water supply"
              display={water.display}
              color={water.color}
              status={water.status}
              delta={pWater ? Math.round(water.value-pWater) : undefined}
              deltaUnit="%"
            />
            <PressureRow
              label="Food cost"
              display={food.display}
              color={food.color}
              status={food.status}
              delta={pFood ? Math.round(food.value-pFood) : undefined}
              deltaUnit="/wk"
            />
          </div>
          <div>
            <PressureRow
              label="Storm risk"
              display={storm.display}
              color={storm.color}
              status=""
              delta={undefined}
              isFirst={true}
            />
            <PressureRow
              label="Extreme heat"
              display={heat.display}
              color={heat.color}
              status={heat.status}
              delta={pHeat ? Math.round(heat.value-pHeat) : undefined}
              deltaUnit=" days"
            />
            <PressureRow
              label="Social cohesion"
              display={social.display}
              color={social.color}
              status={social.status}
              delta={undefined}
            />
          </div>
        </div>

        {/* Traditional AGI pressure meters — compact secondary row */}
        <div style={{ display:'flex', gap:'6px 18px', flexWrap:'wrap', marginTop:8, paddingTop:7, borderTop:'1px solid var(--border)' }}>
          {[
            { label:'Resources',   v:state.resourceScarcity||28 },
            { label:'Governance',  v:state.governanceShift||30 },
            { label:'Climate',     v:state.climateDisruption||35 },
            { label:'War',         v:state.geopoliticalWar||22 },
            { label:'Religious',   v:state.religiousRadical||18 },
            { label:'Apocalyptic', v:state.apocalypticBelief||15 },
          ].map(m => {
            const c = m.v>75?'var(--red2)':m.v>50?'var(--amber)':'var(--text3)';
            return (
              <div key={m.label} style={{ display:'flex', alignItems:'center', gap:5 }}>
                <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.56rem', color:'var(--text3)' }}>{m.label}</span>
                <div style={{ width:36, height:3, background:'var(--bg3)', borderRadius:2, overflow:'hidden' }}>
                  <div style={{ height:'100%', borderRadius:2, background:c, width:`${m.v}%`, transition:'width 0.6s ease' }} />
                </div>
                <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.56rem', color:c }}>{Math.round(m.v)}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
