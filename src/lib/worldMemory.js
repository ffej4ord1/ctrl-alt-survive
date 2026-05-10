// ── WORLD MEMORY SYSTEM ───────────────────────────────────────────────────
// Compresses each quarter's events into a growing narrative memory
// Passed to narrator each turn so Year 4 references Year 1 decisions

export function addMemoryEntry(state, entry) {
  const memory = state.worldMemory || [];
  const compressed = {
    t: state.turnNumber,
    y: state.year,
    q: state.quarter,
    d: entry.decision?.slice(0, 60),
    n: entry.narrative?.slice(0, 80),
    k: entry.key, // key event flag
  };
  return [...memory.slice(-15), compressed]; // keep last 15 entries
}

export function formatMemoryForPrompt(state) {
  const memory = state.worldMemory || [];
  if (memory.length === 0) return '';
  
  const lines = memory.map(m => {
    const yr = ['2026','2027','2028','2029','2030'][(m.y||1)-1];
    const qt = ['Q1','Q2','Q3','Q4'][(m.q||1)-1];
    return `${yr} ${qt}: ${m.d ? `[${m.d}]` : ''} ${m.n || ''}${m.k ? ` ★${m.k}` : ''}`;
  });
  return `\nFamily history:\n${lines.join('\n')}`;
}

// Credibility gap — tracks official claims vs game reality
export function getCredibilityGap(state) {
  const gaps = [];
  const fuel = 3.10 * (1 + (state.resourceScarcity||28)*0.008 + (state.geopoliticalWar||22)*0.004);
  
  if (fuel > 4.50) gaps.push({
    claim: 'Government: fuel prices are stabilizing',
    reality: `Actual pump price: $${fuel.toFixed(2)}/gal`,
    meter: 'governanceShift', impact: 3,
  });
  
  const water = 100 - ((state.resourceScarcity||28)*0.5) - ((state.climateDisruption||35)*0.2);
  if (water < 65) gaps.push({
    claim: 'Water authority: supply is adequate for current demand',
    reality: `Aquifer at ${Math.round(water)}% capacity`,
    meter: 'resourceScarcity', impact: 2,
  });
  
  if ((state.agiDisruption||12) > 50) gaps.push({
    claim: 'Tech executives: AGI will create more jobs than it eliminates',
    reality: `${Math.round(state.agiDisruption)}% AGI disruption — white-collar employment down significantly`,
    meter: 'agiDisruption', impact: 3,
  });

  if ((state.religiousRadical||18) > 35) gaps.push({
    claim: 'Evangelical coalition: AGI systems are prophetically significant — preparation is spiritual duty',
    reality: `Social cohesion declining, apocalyptic belief at ${Math.round(state.apocalypticBelief||15)}%`,
    meter: 'apocalypticBelief', impact: 4,
  });

  if ((state.climateDisruption||35) > 55) gaps.push({
    claim: 'Insurance industry: Florida remains insurable with proper risk management',
    reality: `Major insurers have exited, Citizens Insurance overwhelmed`,
    meter: 'climateDisruption', impact: 2,
  });

  return gaps;
}
