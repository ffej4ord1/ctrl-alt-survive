export const TOTAL_QUARTERS = 20;

export const INITIAL_STATE = {
  quarter: 1, year: 1,

  // Financials — monthly (post-tax, post-deduction take-home)
  // Marcus gross $80K = ~$5,400/mo gross; minus health ins $850, 401k $325 = ~$3,340 take-home
  // Dana gross $72K   = ~$4,800/mo gross; minus 401k $325 = ~$2,980 take-home
  savings:        18400,
  marcusIncome:   3340,
  danaIncome:     2980,

  // Pre-tax deductions (tracked separately for realism)
  marcusHealthIns:  850,    // family health insurance plan
  marcus401k:       325,    // monthly 401k contribution
  dana401k:         325,    // monthly 401k contribution
  employerMatchPct: 0.45,   // employer matches 45% of contribution
  retirementBalance: 42000, // existing 401k balance

  // Fixed monthly expenses
  mortgage:       1800,
  carLoans:       660,
  utilities:      320,
  groceries:      1200,
  lawnUpkeep:     320,

  // Split-out insurance
  waterGarbage:   85,
  carInsurance:   220,
  homeInsurance:  160,

  // New lifestyle expenses
  gasFuel:        320,
  vehicleMaint:   120,
  clothing:       180,
  personalCare:   85,

  // House value tracking
  homeValue:        285000,  // current market value
  homePurchasePrice:285000,  // what they paid
  mortgageBalance:  187000,  // remaining principal
  mortgageRate:     0.065,   // 6.5% fixed

  // Permanent monthly modifiers from investments
  utilityOffset:  0,   // negative = solar savings
  incomeBoost:    0,   // side income stream

  // Wellbeing
  familyStress:   22,
  stabilityScore: 680,

  // Job security 0-100
  marcusJobSecurity: 95,
  danaJobSecurity:   90,

  // Individual stress 0-100
  marcusStress: 20, danaStress: 20,
  tylerStress:  15, aidenStress: 10,
  houseStress:  15,

  // Adult ages
  marcusAge: 46,   // born 1980 — senior operations at water authority
  danaAge:   44,   // born 1982 — vice principal
  // Children ages — advance each year
  tylerAge: 16, aidenAge: 13,

  // Family alive flags
  marcusAlive: true, danaAlive: true,
  tylerAlive:  true, aidenAlive: true,

  // Consequence flags from radical decisions
  noHealthcare:   false,
  noMortgage:     false, // defaulted
  offGrid:        false,
  solarInstalled: false,
  emergencyFund:  0,

  // World Pressure Meters 0-100
  agiDisruption:      12,
  resourceScarcity:   28,
  climateDisruption:  35,
  geopoliticalWar:    22,
  governanceShift:    30,
  religiousRadical:   18,
  apocalypticBelief:  15,

  // Alert tracking
  seenAlerts: [],
  // World memory — grows each quarter
  worldMemory: [],
  // School arc tracking
  schoolEventsSeen: [],
  schoolClosureDecided: false,

  // Wildcard system
  wildcardRolls:    0,     // total rolls used
  wildcardThisQtr:  false, // already rolled this quarter
  wildcardLog:      [],    // history of roll outcomes

  // Pending investment modal
  pendingInvestment: null, // { type, label, options }

  // AI conversation history
  history: [],

  // Game over
  gameOver:      false,
  gameWon:       false,
  currentEnding: null,

  // Last headline (drives decisions next turn)
  lastHeadline: '',

  // Turn number 1-20
  turnNumber: 0,
};

export const QUARTERS   = ['Q1','Q2','Q3','Q4'];
export const YEAR_LABELS= ['2026','2027','2028','2029','2030'];

export function getQuarterLabel(s) {
  return `Year ${s.year} — ${QUARTERS[s.quarter-1]} ${YEAR_LABELS[s.year-1]}`;
}

export function getMonthlyExpenses(s) {
  const base =
    (s.mortgage        || 0)   +
    (s.carLoans        || 0)   +
    (s.utilities       || 0)   + (s.utilityOffset || 0) +
    (s.groceries       || 0)   +
    (s.lawnUpkeep      || 0)   +
    (s.waterGarbage    || 85)  +
    (s.carInsurance    || 220) +
    (s.homeInsurance   || 160) +
    (s.gasFuel         || 320) +
    (s.vehicleMaint    || 120) +
    (s.clothing        || 180) +
    (s.personalCare    || 85);
  return Math.max(800, base);
}

export function getMonthlyDeductions(s) {
  // Pre-tax deductions shown separately from expenses
  return (s.marcusHealthIns || 850) + (s.marcus401k || 325) + (s.dana401k || 325);
}

export function getTotalMonthlyOut(s) {
  return getMonthlyExpenses(s) + getMonthlyDeductions(s);
}

export function getMonthlyCashFlow(s) {
  return s.marcusIncome + s.danaIncome + s.incomeBoost - getMonthlyExpenses(s);
}

export function getAGILabel(p) {
  if (p < 25) return 'Early';
  if (p < 50) return 'Spreading';
  if (p < 75) return 'Disrupting';
  return 'Crisis';
}

export function stressColor(v) {
  if (v < 35) return '#3A8B5C';
  if (v < 60) return '#D4843A';
  return '#B53030';
}

export function cashFlowClass(v) {
  if (v > 1000) return 'good';
  if (v > 0)    return 'warn';
  return 'bad';
}

export function jobClass(v) {
  if (v >= 75) return 'good';
  if (v >= 50) return 'warn';
  return 'bad';
}

export function clamp(v, min=0, max=100) {
  return Math.min(max, Math.max(min, v));
}



// ── RETIREMENT HEALTH ─────────────────────────────────────────────────────
// At 46, Marcus should have ~3x salary saved ($240K) — he has $42K
// This gap is a real tension throughout the game
export function getRetirementHealth(state) {
  const marcusAge   = state.marcusAge || 46;
  const balance     = state.retirementBalance || 42000;
  const targetMultiple = marcusAge < 40 ? 1 : marcusAge < 45 ? 2 : marcusAge < 50 ? 3 : marcusAge < 55 ? 4 : 5;
  const targetAmount   = (state.marcusIncome || 3340) * 12 * targetMultiple; // rough gross
  const targetGross    = 80000 * targetMultiple; // based on gross salary
  const pct            = Math.round((balance / targetGross) * 100);
  const yearsToRetire  = 65 - marcusAge;
  const gap            = Math.max(0, targetGross - balance);

  return {
    balance, targetGross, gap, pct, yearsToRetire, marcusAge,
    status: pct >= 80 ? 'on track' : pct >= 50 ? 'behind' : pct >= 25 ? 'significantly behind' : 'critically underfunded',
    statusColor: pct >= 80 ? 'var(--green2)' : pct >= 50 ? 'var(--amber)' : 'var(--red2)',
  };
}

// ── PASSIVE JOB SECURITY DECAY ────────────────────────────────────────────
// Each quarter without upskilling, job security declines passively
// The rate accelerates with AGI disruption and year
export function applyPassiveJobDecay(state) {
  if (state.offGrid) return state; // off-grid = no job anyway

  const agi     = state.agiDisruption || 12;
  const year    = state.year || 1;

  // Base decay per quarter — accelerates with AGI meter and year
  const marcusDecay = year === 1 ? (agi > 20 ? 1.5 : 0.8)
                    : year === 2 ? (agi > 40 ? 3   : 2)
                    : year === 3 ? (agi > 55 ? 4   : 3)
                    : year === 4 ? (agi > 65 ? 5   : 4)
                    :              5;

  // Dana decays slower — school jobs have more institutional protection
  const danaDecay = marcusDecay * 0.65;

  return {
    ...state,
    marcusJobSecurity: Math.max(0, (state.marcusJobSecurity||95) - marcusDecay),
    danaJobSecurity:   Math.max(0, (state.danaJobSecurity||90)   - danaDecay),
  };
}

// ── ANNUAL COST INFLATION ─────────────────────────────────────────────────
// Called once at the start of each new year
export function applyAnnualInflation(state) {
  const resourceFactor = 1 + (state.resourceScarcity / 1000);
  const climateFactor  = 1 + (state.climateDisruption / 1500);

  return {
    ...state,
    groceries:  Math.round(state.groceries  * resourceFactor),
    utilities:  Math.round(state.utilities  * climateFactor),
    insurance:  Math.round(state.insurance  * resourceFactor),
    // Age up everyone
    marcusAge: (state.marcusAge || 46) + 1,
    danaAge:   (state.danaAge   || 44) + 1,
    tylerAge:  (state.tylerAge  || 16) + 1,
    aidenAge:  (state.aidenAge  || 13) + 1,
  };
}

// ── QUARTERLY INCOME ──────────────────────────────────────────────────────
export function applyQuarterlyIncome(state) {
  const cf = getMonthlyCashFlow(state);

  // 401k grows each quarter: employee contribution + employer match
  const marcus401k    = state.marcus401k    || 325;
  const dana401k      = state.dana401k      || 325;
  const matchPct      = state.employerMatchPct || 0.45;
  const employeeTotal = (marcus401k + dana401k) * 3;          // 3 months
  const employerMatch = employeeTotal * matchPct;
  const retirementGrowth = employeeTotal + employerMatch;

  // 401k money is NOT added to savings — it goes to retirement balance only
  // Savings only reflects take-home cash flow
  return {
    ...state,
    savings:           Math.max(0, state.savings + cf * 3),
    retirementBalance: (state.retirementBalance || 42000) + retirementGrowth,
  };
}

// ── APPLY AI RESPONSE ─────────────────────────────────────────────────────
export function applyAIResponse(state, p) {
  let next = {
    ...state,
    savings:           Math.max(0, state.savings + (p.savings_change    || 0)),
    marcusIncome:      Math.max(0, state.marcusIncome + (p.marcus_income_change || 0)),
    danaIncome:        Math.max(0, state.danaIncome   + (p.dana_income_change   || 0)),
    // Persistent monthly expense change
    utilities:         Math.max(80, state.utilities   + (p.utility_monthly_change || 0)),
    groceries:         Math.max(600,state.groceries   + (p.grocery_monthly_change || 0)),
    insurance:         Math.max(100,state.insurance   + (p.insurance_monthly_change || 0)),
    incomeBoost:       Math.max(0, state.incomeBoost  + (p.income_boost_change   || 0)),
    utilityOffset:     state.utilityOffset + (p.utility_offset_change || 0),
    familyStress:      clamp(state.familyStress   + (p.stress_change || 0)),
    agiDisruption:     clamp(state.agiDisruption  + (p.agi_change    || 4), 0, 100),
    resourceScarcity:  clamp(state.resourceScarcity + (p.resource_change || 2), 0, 100),
    climateDisruption: clamp(state.climateDisruption+(p.climate_change|| 2), 0, 100),
    geopoliticalWar:   clamp(state.geopoliticalWar + (p.war_change    || 2), 0, 100),
    governanceShift:   clamp(state.governanceShift + (p.governance_change || 2), 0, 100),
    religiousRadical:  clamp(state.religiousRadical+ (p.religious_change || 1), 0, 100),
    apocalypticBelief: clamp(state.apocalypticBelief+(p.apocalyptic_change||1),0,100),
    marcusJobSecurity: clamp(state.marcusJobSecurity+(p.marcus_job_change||0),0,100),
    danaJobSecurity:   clamp(state.danaJobSecurity  +(p.dana_job_change  ||0),0,100),
    stabilityScore:    clamp(state.stabilityScore   +(p.stability_change ||0),0,1000),
    marcusStress:      clamp(state.marcusStress  + (p.stress_change||0)*0.9),
    danaStress:        clamp(state.danaStress    + (p.stress_change||0)*0.7),
    tylerStress:       clamp(state.tylerStress   + (p.stress_change||0)*0.5),
    aidenStress:       clamp(state.aidenStress   + (p.stress_change||0)*0.4),
    houseStress:       clamp(state.houseStress   + 2),
    // Consequence flags
    noHealthcare: p.set_no_healthcare  ? true  : (p.restore_healthcare ? false : state.noHealthcare),
    offGrid:      p.set_off_grid       ? true  : state.offGrid,
    solarInstalled: p.set_solar        ? true  : state.solarInstalled,
    noMortgage:   p.set_no_mortgage    ? true  : state.noMortgage,
    // Deaths
    marcusAlive:  p.marcus_dies ? false : state.marcusAlive,
    danaAlive:    p.dana_dies   ? false : state.danaAlive,
    tylerAlive:   p.tyler_dies  ? false : state.tylerAlive,
    aidenAlive:   p.aiden_dies  ? false : state.aidenAlive,
  };

  // If Marcus dies, lose his income
  if (p.marcus_dies) next.marcusIncome = 0;
  if (p.dana_dies)   next.danaIncome   = 0;

  return next;
}

// ── COMMUNITY BENCHMARKS (simulated averages by turn) ─────────────────────
const COMMUNITY_SAVINGS = [
  18400,18200,17800,17200,  // Y1
  16800,16200,15400,14600,  // Y2
  14000,13200,12500,12000,  // Y3
  11400,10800,10200, 9800,  // Y4
   9200, 8800, 8200, 7800,  // Y5
];

export function getCommunityComparison(state) {
  const idx = Math.min(19, (state.turnNumber || 1) - 1);
  const avg = COMMUNITY_SAVINGS[idx];
  const pct = Math.round((state.savings / avg) * 100);
  if (pct >= 130) return { label: 'Top 15%', color: '#3A8B5C', pct };
  if (pct >= 110) return { label: 'Top 30%', color: '#5A9B7C', pct };
  if (pct >= 90)  return { label: 'Average', color: '#D4843A', pct };
  if (pct >= 70)  return { label: 'Bottom 35%', color: '#B54E28', pct };
  return { label: 'Bottom 20%', color: '#B53030', pct };
}



// ── OFF-GRID BUDGET RECONFIGURATION ──────────────────────────────────────
// Called immediately when the family goes off-grid.
// Resets all house/utility/insurance expenses to zero and
// adjusts vehicle-related costs to one-car reality.
export function applyOffGridBudget(state, scenario) {
  return {
    ...state,
    // House gone — mortgage and all house-related costs eliminated
    mortgage:       0,
    homeInsurance:  0,
    lawnUpkeep:     0,

    // Utilities gone — no house means no electric, water, garbage
    utilities:      0,
    utilityOffset:  0,
    waterGarbage:   0,

    // One car remains — second loan gone, insurance halved, fuel halved
    carLoans:       250,     // keep one car payment (the cheaper Toyota)
    carInsurance:   110,     // single-car minimum coverage
    gasFuel:        160,     // one car, less commuting

    // Vehicle maintenance stays — still need the one car
    vehicleMaint:   80,

    // Food costs shift based on survival scenario
    groceries: scenario === 'farming'  ? 300
             : scenario === 'hunting'  ? 400
             : scenario === 'community'? 500
             : 700,  // remote_work — still buying some food

    // Personal care drops significantly
    personalCare:   20,  // haircuts become rare
    clothing:       40,  // buying almost nothing new

    // Flags
    offGrid:        true,
    noMortgage:     true,
    noHealthcare:   true,
    solarInstalled: false, // no house to put it on
  };
}

// Returns a plain-English summary of what changed in the budget
export function getOffGridBudgetChanges(stateBefore, stateAfter) {
  const lines = [];
  const fields = [
    { key:'mortgage',      label:'Mortgage' },
    { key:'homeInsurance', label:'Home insurance' },
    { key:'utilities',     label:'Electricity' },
    { key:'waterGarbage',  label:'Water & garbage' },
    { key:'lawnUpkeep',    label:'Lawn & upkeep' },
    { key:'carLoans',      label:'Car loans' },
    { key:'carInsurance',  label:'Car insurance' },
    { key:'gasFuel',       label:'Gas & fuel' },
    { key:'groceries',     label:'Groceries' },
  ];
  fields.forEach(({ key, label }) => {
    const before = stateBefore[key] || 0;
    const after  = stateAfter[key]  || 0;
    if (before !== after) {
      const diff = after - before;
      lines.push({ label, before, after, diff });
    }
  });
  return lines;
}

// ── MORTGAGE AMORTIZATION ─────────────────────────────────────────────────
// Called each quarter — reduces principal by one quarter of annual payment
export function applyMortgagePayment(state) {
  if (!state.mortgageBalance || state.mortgageBalance <= 0 || state.noMortgage) return state;
  const monthly = state.mortgage || 1800;
  const rate    = (state.mortgageRate || 0.065) / 12;
  // Interest portion of this month's payment
  const interestPortion = state.mortgageBalance * rate;
  const principalPortion = Math.max(0, monthly - interestPortion);
  // 3 months per quarter
  const newBalance = Math.max(0, state.mortgageBalance - principalPortion * 3);
  return { ...state, mortgageBalance: Math.round(newBalance) };
}

// ── HOUSE VALUE SHIFT ─────────────────────────────────────────────────────
// Called each quarter based on world pressure conditions
export function applyHomeValueShift(state) {
  if (state.noMortgage || state.offGrid) return state;

  let pctChange = 0;

  // Climate disruption erodes value in high-risk areas
  if (state.climateDisruption > 60) pctChange -= 0.008;
  else if (state.climateDisruption > 40) pctChange -= 0.003;

  // Governance shift (instability) hurts property values
  if (state.governanceShift > 65) pctChange -= 0.006;
  else if (state.governanceShift > 45) pctChange -= 0.002;

  // AGI disruption affects neighborhood employment -> values
  if (state.agiDisruption > 70) pctChange -= 0.007;
  else if (state.agiDisruption > 45) pctChange -= 0.002;
  else if (state.agiDisruption < 25) pctChange += 0.003; // early AGI = tech boom

  // Resource scarcity (water issues) hits Florida/SW hard
  if (state.resourceScarcity > 60) pctChange -= 0.005;

  // Geopolitical stability is bad for markets
  if (state.geopoliticalWar > 55) pctChange -= 0.004;

  // Base market drift — slight appreciation in stable times
  if (Math.abs(pctChange) < 0.005) pctChange += 0.004;

  const newValue = Math.max(80000, Math.round(state.homeValue * (1 + pctChange)));
  return { ...state, homeValue: newValue };
}

export function getHomeEquity(state) {
  return Math.max(0, (state.homeValue || 285000) - (state.mortgageBalance || 187000));
}

export function getHomeValueTrend(state) {
  const diff = (state.homeValue || 285000) - (state.homePurchasePrice || 285000);
  if (diff > 20000)  return { label: 'Appreciating',  color: 'var(--green2)' };
  if (diff > 0)      return { label: 'Stable',        color: 'var(--text2)' };
  if (diff > -15000) return { label: 'Softening',     color: 'var(--amber)' };
  return               { label: 'Declining',          color: 'var(--red2)' };
}

// ── END CONDITIONS ────────────────────────────────────────────────────────
export function checkEndConditions(state) {
  // Hard stops
  if (state.savings <= 0 && getMonthlyCashFlow(state) < -500)
    return { gameOver: true, currentEnding: 'broken' };
  if (state.familyStress >= 100)
    return { gameOver: true, currentEnding: 'broken' };
  if (!state.marcusAlive && !state.danaAlive)
    return { gameOver: true, currentEnding: 'broken' };

  // Turn 20 complete — force ending
  if (state.turnNumber >= 20)
    return { gameOver: true, gameWon: true, currentEnding: determineEnding(state) };

  return null;
}

export function determineEnding(state) {
  const s = scorePlaythrough(state);
  if (s >= 78) return 'thriving';
  if (s >= 58) return 'stable';
  if (s >= 38) return 'surviving';
  if (s >= 18) return 'struggling';
  return 'broken';
}

export function scorePlaythrough(state) {
  let score = 0;
  if (state.savings >= 60000) score += 25;
  else if (state.savings >= 30000) score += 18;
  else if (state.savings >= 10000) score += 10;
  else if (state.savings >= 3000)  score += 5;
  const avgJob = (state.marcusJobSecurity + state.danaJobSecurity) / 2;
  score += Math.round(avgJob / 4);
  score += Math.round((100 - state.familyStress) / 5);
  if (state.familyStress < 30) score += 15;
  else if (state.familyStress < 50) score += 10;
  else if (state.familyStress < 70) score += 5;
  if (state.agiDisruption < 60) score += 15;
  else if (state.agiDisruption < 75) score += 8;
  else score += 3;
  if (!state.marcusAlive || !state.danaAlive) score -= 20;
  return Math.max(0, Math.min(100, score));
}

export const ENDINGS = {
  thriving:   { title:'Thriving',   subtitle:"The Hendersons didn't just survive — they built a better life.",    color:'#3A8B5C', icon:'◈' },
  stable:     { title:'Stable',     subtitle:"Bumps along the road, but the family came through intact.",          color:'#2E6AAA', icon:'◆' },
  surviving:  { title:'Surviving',  subtitle:"Things are tight. Real scars. But there is hope.",                   color:'#D4843A', icon:'◇' },
  struggling: { title:'Struggling', subtitle:"The Hendersons are in genuine hardship. Any shock could break them.", color:'#B54E28', icon:'◻' },
  broken:     { title:'Broken',     subtitle:"The family didn't make it through intact.",                           color:'#B53030', icon:'○' },
};
