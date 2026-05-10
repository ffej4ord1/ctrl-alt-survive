// ── OFF-GRID / WOODS DECISION SYSTEM ─────────────────────────────────────
// The most consequential decision in the game gets its own full logic module

export const OFF_GRID_SCENARIOS = {
  // How the family actually survives off-grid depends on what they do
  farming: {
    label: 'Subsistence farming',
    monthlyFoodCost: -900,    // saves vs buying groceries
    monthlyFoodRisk: 0.15,    // 15% chance each quarter of crop failure
    healthRisk: 0.08,
    stressModifier: -5,
    incomeReplacement: 0,
    description: 'The family grows their own food. Cheaper but physically demanding and weather-dependent.',
  },
  hunting: {
    label: 'Hunting and foraging',
    monthlyFoodCost: -600,
    monthlyFoodRisk: 0.25,
    healthRisk: 0.12,         // injury risk
    stressModifier: 5,
    incomeReplacement: 0,
    description: 'Marcus hunts. Inconsistent but free. Physical injury risk is real.',
  },
  remote_work: {
    label: 'Remote consulting (partial income)',
    monthlyFoodCost: 0,
    monthlyFoodRisk: 0,
    healthRisk: 0.05,
    stressModifier: -10,
    incomeReplacement: 2400,  // partial income maintained
    description: 'Marcus consults remotely using satellite internet. Partial income but dependent on connectivity.',
  },
  community: {
    label: 'Join a rural commune',
    monthlyFoodCost: -400,
    monthlyFoodRisk: 0.10,
    healthRisk: 0.06,
    stressModifier: -15,      // community reduces stress
    incomeReplacement: 800,
    description: 'Join an existing intentional community. Shared resources, shared risk, shared decision-making.',
  },
};

// What moving off-grid costs and changes
export function getOffGridConsequences(scenario) {
  return {
    // One-time costs
    movingCost: -15000,       // selling house, moving, setting up
    homeSaleProfit: 85000,    // rough equity realization

    // Monthly changes
    mortgageEliminated: true, // no more $1,800/mo mortgage
    noHealthcare: true,
    marcusIncomeChange: scenario.incomeReplacement - 4800, // replace vs lose
    danaIncomeChange: -4320,  // Dana loses job entirely
    groceryChange: scenario.monthlyFoodCost,
    utilitiesChange: -280,    // off-grid has minimal utility costs
    insuranceChange: -380,    // no home insurance needed
    lawnChange: -320,         // no lawn

    // Wellbeing
    stressChange: scenario.stressModifier,
    stabilityScoreChange: -200,

    // Flags
    offGrid: true,
    noHealthcare: true,
    noMortgage: true,
  };
}

// ── HEALTHCARE CONSEQUENCES ────────────────────────────────────────────────
// When noHealthcare=true, health events become potentially fatal
export const HEALTH_EVENTS_NO_CARE = [
  { member: 'Tyler',  event: 'appendicitis',     fatal: 0.35, desc: 'Tyler develops severe abdominal pain. Without healthcare access, the family debates driving 3 hours to the nearest ER. By the time they decide, it has been 18 hours.' },
  { member: 'Aiden',  event: 'infection',        fatal: 0.30, desc: 'Aiden cuts his hand on a fence post. Without antibiotics, a simple wound becomes a spreading infection over the following week.' },
  { member: 'Marcus', event: 'cardiac event',    fatal: 0.25, desc: 'Marcus collapses in the field. No AED. No ambulance within 40 minutes. Dana performs CPR.' },
  { member: 'Dana',   event: 'complications',    fatal: 0.20, desc: 'Dana develops symptoms that, in any other life, would have been caught at a routine checkup two years earlier.' },
  { member: 'Tyler',  event: 'snake bite',       fatal: 0.28, desc: 'Tyler is bitten clearing brush. Anti-venom is 60 miles away.' },
  { member: 'Aiden',  event: 'allergic reaction',fatal: 0.32, desc: "Aiden's EpiPen expired six months ago. They hadn't replaced it." },
];

// ── FARMING FAILURE EVENTS ─────────────────────────────────────────────────
export const FARMING_FAILURES = [
  'A late frost kills the early spring crop. The family has four weeks of stored food.',
  'Drought reduces the harvest by 70%. Marcus considers going back to the city.',
  'Deer and rabbits devastate the vegetable garden. Aiden built the fence but left gaps.',
  'The well shows signs of contamination from upstream agricultural runoff.',
  'A wildfire burns 40 acres of the adjacent property and scorch-damages the family garden.',
];

// ── OFF-GRID SKILL PROGRESSION ─────────────────────────────────────────────
// The family gets better at surviving over time if they stick with it
export function getOffGridSkillBonus(yearsOffGrid) {
  if (yearsOffGrid < 1) return 0;
  if (yearsOffGrid < 2) return 0.05;  // 5% reduction in failure rates
  if (yearsOffGrid < 3) return 0.15;
  return 0.25;  // veteran homesteaders
}

// ── RETURN TO CIVILIZATION ─────────────────────────────────────────────────
// Can the family return? At what cost?
export function getReturnConsequences(state) {
  const yearsAway = state.year - (state.offGridSince || 1);
  return {
    jobSearchMonths: 3 + yearsAway * 2,        // months to find work
    marcusIncomeReduction: yearsAway * 200,     // skill gap penalty per year
    danaIncomeReduction: yearsAway * 300,       // harder to return to school admin
    savingsImpact: -8000 - (yearsAway * 3000), // re-entry costs
    stabilityBonus: 80,
    noHealthcare: false,
    description: `After ${yearsAway} year${yearsAway>1?'s':''} off-grid, returning to civilization is expensive and humbling. Employers see the gap.`,
  };
}
