import React from 'react';
import { stressColor } from '../lib/gameState';
import { FAMILY_LOCATION } from '../lib/familyChronicle';
import { getSchoolSituation } from '../lib/schoolArc';

function Member({ name, role, age, stress, status, alive, hide }) {
  if (hide) return null;
  const c = alive === false ? '#444' : stressColor(stress);
  return (
    <div style={{
      background: 'var(--surface)', border: `1px solid var(--border)`,
      borderRadius: 'var(--radius)', padding: '8px 11px',
      opacity: alive === false ? 0.45 : 1,
    }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:2 }}>
        <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.74rem', fontWeight:500, color: alive===false?'var(--text3)':'var(--text)' }}>
          {name}
        </span>
        {alive === false
          ? <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.58rem', color:'var(--red2)' }}>DECEASED</span>
          : <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:c }}>{Math.round(stress)}%</span>
        }
      </div>
      <div style={{ fontSize:'0.7rem', color:'var(--text3)', marginBottom: alive===false?0:5, lineHeight:1.3 }}>
        {age && <span style={{ fontFamily:'var(--ff-mono)', color:'var(--amber)', marginRight:5 }}>Age {age}</span>}
        {role}
      </div>
      {alive !== false && (
        <>
          <div style={{ height:3, background:'var(--bg3)', borderRadius:2, overflow:'hidden' }}>
            <div style={{ height:'100%', borderRadius:2, background:c, width:`${Math.min(100,stress)}%`, transition:'width 0.5s ease' }} />
          </div>
          <div style={{ fontSize:'0.66rem', color:'var(--text3)', marginTop:3 }}>{status}</div>
        </>
      )}
    </div>
  );
}

function stressWord(v) {
  if (v > 75) return 'High stress'; if (v > 50) return 'Worried';
  if (v > 30) return 'Managing'; return 'Stable';
}

export default function FamilyPanel({ state }) {
  const loc   = FAMILY_LOCATION;
  const year  = ['2026','2027','2028','2029','2030'][(state.year||1)-1];

  const marcusAge = state.marcusAge || 46;
  const danaAge   = state.danaAge   || 44;
  const tylerAge  = state.tylerAge  || 16;
  const aidenAge  = state.aidenAge  || 13;

  return (
    <div style={{ borderBottom:'1px solid var(--border)', background:'var(--bg2)' }}>
      {/* Header */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'8px 22px 6px' }}>
        <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.58rem', color:'var(--text3)', letterSpacing:'0.1em', textTransform:'uppercase' }}>
          The Henderson Family — {year}
        </span>
        <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:'var(--text3)' }}>
          📍 {loc.street}, {loc.city}, {loc.state} {loc.zip}
        </span>
      </div>

      {/* Member cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:7, padding:'0 22px 10px' }}>
        <Member
          name="Marcus"
          age={marcusAge}
          role={state.offGrid ? 'Off-grid' : `Water Co. · ${Math.round(state.marcusJobSecurity||95)}% secure`}
          stress={state.marcusStress||20}
          status={stressWord(state.marcusStress||20)}
          alive={state.marcusAlive}
        />
        <Member
          name="Dana"
          age={danaAge}
          role={state.offGrid ? 'No job' : state.schoolEventsSeen?.includes('hartwell_retires') ? 'Principal, Tuskawilla MS' : `Vice Principal · ${Math.round(state.danaJobSecurity||90)}% secure`}
          stress={state.danaStress||20}
          status={getSchoolSituation(state).slice(0,40)}
          alive={state.danaAlive}
        />
        <Member
          name="Tyler"
          age={tylerAge}
          role={tylerAge >= 18 ? 'Adult — launching' : `${loc.tylerSchool}`}
          stress={state.tylerStress||15}
          status={state.tylerStress > 50 ? 'Anxious' : state.tylerStress > 30 ? 'Watching' : 'Curious'}
          alive={state.tylerAlive}
        />
        <Member
          name="Aiden"
          age={aidenAge}
          role={aidenAge >= 18 ? 'Adult' : `${loc.aidenSchool}`}
          stress={state.aidenStress||10}
          status={state.aidenStress > 50 ? 'Noticing' : 'Unaware'}
          alive={state.aidenAlive}
        />
      </div>

      {/* Flags */}
      <div style={{ display:'flex', gap:8, padding:'0 22px 10px', flexWrap:'wrap' }}>
        {state.solarInstalled && <Flag label="Solar installed" color="var(--green2)" />}
        {state.noHealthcare   && <Flag label="No healthcare"   color="var(--red2)" />}
        {state.offGrid        && <Flag label="Off-grid"        color="var(--amber)" />}
        {state.noMortgage     && <Flag label="Mortgage defaulted" color="var(--red2)" />}
        {(state.incomeBoost||0) > 0 && <Flag label={`+$${state.incomeBoost}/mo side income`} color="var(--amber)" />}
        {marcusAge >= 50      && <Flag label={`Marcus ${marcusAge} — late-career`} color="var(--amber)" />}
      </div>
    </div>
  );
}

function Flag({ label, color }) {
  return (
    <span style={{
      fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color,
      border:`1px solid ${color}`, borderRadius:12, padding:'2px 9px',
    }}>
      {label}
    </span>
  );
}
