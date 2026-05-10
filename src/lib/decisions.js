import { SCHOOL_CLOSURE_OPTIONS } from './schoolArc';

// ── CTRL//ALT//SURVIVE — DECISION ENGINE ─────────────────────────────────
// Decisions are calibrated to the current year, quarter, news, and family state.
// Every quarter produces exactly one decision per moral category + Do Nothing.

export const INVESTMENT_PROMPTS = {
  solar: {
    label: 'How much are you investing in solar?',
    options: [
      { label: '$5,000 — basic system', amount: 5000, monthlyOffset: -120 },
      { label: '$10,000 — full roof array', amount: 10000, monthlyOffset: -180 },
      { label: '$18,000 — solar + battery backup', amount: 18000, monthlyOffset: -220 },
    ],
  },
  upskill: {
    label: 'What level of training are you committing to?',
    options: [
      { label: '$400 — online certificate', amount: 400, jobBoost: 6 },
      { label: '$1,200 — community college course', amount: 1200, jobBoost: 12 },
      { label: '$3,500 — full bootcamp', amount: 3500, jobBoost: 20 },
    ],
  },
  home_harden: {
    label: 'How much into home hardening?',
    options: [
      { label: '$2,000 — storm shutters', amount: 2000, insuranceSave: 40 },
      { label: '$6,000 — roof + shutters', amount: 6000, insuranceSave: 80 },
      { label: '$12,000 — full hardening', amount: 12000, insuranceSave: 120 },
    ],
  },
};

export const MORAL_COLORS = {
  good:  '#3A8B5C',
  gray:  '#D4843A',
  dark:  '#8B5030',
  evil:  '#8B1A1A',
};

export const CATEGORY_COLORS = {
  career:    '#D4843A',
  financial: '#3A8B5C',
  home:      '#2E6AAA',
  family:    '#8B5CA0',
  community: '#5C8B6A',
  stance:    '#8B3A1E',
};

// ── DO NOTHING ────────────────────────────────────────────────────────────
function getDoNothingOption(state) {
  const { year, agiDisruption, marcusJobSecurity, familyStress, savings } = state;
  const cf = (state.marcusIncome||0) + (state.danaIncome||0) + (state.incomeBoost||0) -
    ((state.mortgage||0) + (state.carLoans||0) + (state.utilities||0) + (state.groceries||0) +
     (state.lawnUpkeep||0) + (state.waterGarbage||0) + (state.carInsurance||0) +
     (state.homeInsurance||0) + (state.gasFuel||0) + (state.vehicleMaint||0) +
     (state.clothing||0) + (state.personalCare||0));

  const flavor =
    year === 1 && agiDisruption < 30
      ? 'The news is alarming but distant. The mortgage is paid. The kids are in school. The family watches and waits. This is a reasonable choice — for now.'
    : year === 1
      ? 'Life feels mostly normal. The disruptions are real but not yet personal. Doing nothing costs little this quarter. The cost accumulates quietly.'
    : year === 2 && marcusJobSecurity > 75
      ? 'The signals are there but not urgent. Marcus hasn\'t enrolled in anything. Dana hasn\'t made any waves. Another quarter passes. The window stays open, but it won\'t forever.'
    : year === 2
      ? 'Marcus\'s job security is dipping. Dana\'s position has been complicated. Doing nothing this quarter means trusting that nothing breaks. That trust is becoming less reasonable.'
    : year === 3 && familyStress < 50
      ? 'The restructuring meeting was last week. The insurance news was bad. The family is managing — barely. Waiting feels like a strategy. It is becoming denial.'
    : year === 3
      ? 'The margin is thin. The stress is high. Doing nothing this quarter means hoping that the next quarter is better. Hope is not a plan.'
    : year === 4
      ? 'The window for easy choices closed in Year 2. Every quarter of inaction now has a compounding cost. The family still has options — but fewer, and harder ones.'
    : 'Five years in, the consequences of each quarter are visible. Doing nothing is still a choice. At this point, it means accepting the trajectory as-is.';

  const costNote = cf < 0
    ? ` Cash flow is negative ($${Math.abs(cf).toLocaleString()}/mo deficit). Waiting makes this worse.`
    : savings < 5000
    ? ' Savings are dangerously low. Inaction is high-risk.'
    : '';

  return {
    id: 'do_nothing',
    icon: '○',
    category: 'wait',
    moral: 'neutral',
    title: year <= 1 ? 'Watch and wait — nothing urgent yet' : year <= 2 ? 'Hold position — monitor the situation' : year <= 3 ? 'Stay the course — hope things stabilize' : 'Do nothing — accept the current trajectory',
    detail: flavor + costNote,
    weight: Math.max(1, 15 - (year * 3) - (familyStress > 60 ? 3 : 0)),
  };
}

// ── YEAR-CALIBRATED DECISION POOLS ───────────────────────────────────────

function getConstructiveOptions(state, headline) {
  const { year, quarter, marcusJobSecurity, danaJobSecurity, solarInstalled,
          savings, agiDisruption, climateDisruption, tylerAge, aidenAge,
          marcusAlive, danaAlive, incomeBoost } = state;
  const h = (headline||'').toLowerCase();

  const options = [];

  // ── Career upskilling — urgency grows each year ──
  const upskillUrgency = year === 1 ? 'This is the best time to do this — while Marcus still has the leverage of a stable job.'
    : year === 2 ? 'The window for easy upskilling is narrowing. A certification now is worth three times as much as one in a crisis.'
    : 'Marcus is behind the curve. Every quarter without adaptation costs job security. This is urgent.';
  options.push({
    id: 'upskill_marcus', icon: '◈', category: 'career', moral: 'good',
    title: marcusJobSecurity < 70 ? 'Upskill Marcus — urgent' : year === 1 ? 'Upskill Marcus — invest before it\'s necessary' : 'Upskill Marcus — the window is narrowing',
    detail: `Marcus enrolls in AGI operations and infrastructure certification. ${upskillUrgency}`,
    investmentKey: 'upskill',
    weight: year === 1 ? 8 : year === 2 ? 11 : 14,
  });

  // ── Dana's career positioning ──
  const danaDetail = danaJobSecurity > 80
    ? 'Dana chairs the district AI curriculum transition committee. Indispensable is safer than excellent when restructuring is coming.'
    : danaJobSecurity > 60
    ? 'Dana builds alliances with parents, teachers, and the union before the next board vote. Political capital is a form of job security.'
    : 'Dana quietly updates her resume and explores adjacent roles in ed-tech and curriculum consulting. The loyalty runs one way.';
  options.push({
    id: 'dana_advance', icon: '◉', category: 'career', moral: 'good',
    title: danaJobSecurity > 80 ? 'Dana leads the AI transition effort' : danaJobSecurity > 60 ? 'Dana builds her position' : 'Dana prepares an exit strategy',
    detail: danaDetail,
    weight: year === 1 ? 7 : 10,
  });

  // ── Build financial buffer ──
  options.push({
    id: 'build_buffer', icon: '◆', category: 'financial', moral: 'good',
    title: savings < 8000 ? 'Emergency: rebuild savings now' : savings < 20000 ? 'Strengthen the financial buffer' : 'Build toward six months of expenses',
    detail: savings < 5000
      ? 'The family has less than six weeks of runway. Everything discretionary gets cut until this changes. This is not optional.'
      : savings < 20000
      ? 'The difference between surviving a job loss and a financial crisis is measured in months of expenses. Build the buffer while income is stable.'
      : 'Six months of expenses in savings is the standard financial resilience target. The family isn\'t there yet.',
    weight: savings < 8000 ? 14 : savings < 20000 ? 10 : 6,
  });

  // ── Solar — urgency tied to climate meter and year ──
  if (!solarInstalled) {
    const solarNote = h.includes('utility') || h.includes('duke') || h.includes('grid')
      ? 'The headline this quarter is directly relevant. Solar now cuts $160-220/mo permanently and protects against the grid instability described above.'
      : year === 1 ? 'Duke Energy rates are rising and the trend is clear. Solar pays back in 5-7 years and protects against rate increases through Year 5.'
      : year === 2 ? 'The window for the best federal tax credits is narrowing. Every quarter without solar is $160+ in avoidable utility costs.'
      : 'This should have happened in Year 1. The math is still good — the savings are just starting later.';
    options.push({
      id: 'solar', icon: '⬡', category: 'home', moral: 'good',
      title: 'Install solar + battery backup',
      detail: solarNote,
      investmentKey: 'solar',
      weight: year === 1 ? 9 : year === 2 ? 10 : 7,
    });
  } else {
    options.push({
      id: 'home_harden', icon: '⬡', category: 'home', moral: 'good',
      title: 'Harden the house for what\'s coming',
      detail: climateDisruption > 50
        ? 'The climate disruption meter is elevated. Storm shutters, roof reinforcement, and flood barriers now will prevent a larger forced expense later.'
        : 'Storm shutters and roof reinforcement reduce insurance premiums and protect the home\'s value as the climate picture worsens.',
      investmentKey: 'home_harden',
      weight: climateDisruption > 40 ? 9 : 6,
    });
  }

  // ── Family investment — varies by year and stress ──
  const familyTitle = tylerAge >= 18
    ? `Prepare Tyler (${tylerAge}) for what comes next`
    : `Invest in the family — stability compounds`;
  const familyDetail = tylerAge >= 18
    ? `Tyler is an adult. The honest conversation about careers that will exist in the AGI economy needs to happen before he defaults into a path that won\'t survive Year 3.`
    : state.familyStress > 55
    ? `The stress is showing everywhere. Marcus and Dana haven\'t talked about anything except money in weeks. The family needs investment before it fractures.`
    : `Community ties, family dinners, honest conversations. The families who showed up for each other in Year 1 were the ones with generators to share in Year 3.`;
  options.push({
    id: 'family_invest', icon: '◎', category: 'family', moral: 'good',
    title: familyTitle,
    detail: familyDetail,
    weight: state.familyStress > 50 ? 11 : 7,
  });

  // ── Side income — grows in relevance ──
  if (year >= 2 || agiDisruption > 30 || incomeBoost === 0) {
    options.push({
      id: 'side_income', icon: '◐', category: 'career', moral: 'good',
      title: 'Build a side income stream',
      detail: agiDisruption > 50
        ? 'Real money in helping people navigate systems they\'re afraid of. Marcus knows infrastructure. Dana knows institutions. Start now before everyone has the same idea.'
        : 'A side business takes 6 months to produce real income. Starting in Year 2 means having something by Year 3 when it might be necessary.',
      weight: year >= 2 ? 9 : 4,
    });
  }

  // Return highest weight option
  // School closure decision overrides if triggered
  if (state.schoolEventsSeen?.includes('closure_decision') &&
      !state.schoolClosureDecided) {
    options.unshift({
      id: 'school_keep_open', icon: '◉', category: 'career', moral: 'good',
      title: SCHOOL_CLOSURE_OPTIONS.keep_open.title,
      detail: SCHOOL_CLOSURE_OPTIONS.keep_open.detail,
      weight: 20,
    });
  }
  return options.sort((a,b) => b.weight - a.weight)[0];
}

function getGrayOptions(state, headline) {
  const { year, savings, marcusJobSecurity, familyStress, solarInstalled,
          climateDisruption, homeValue, mortgageBalance, incomeBoost } = state;
  const h = (headline||'').toLowerCase();
  const cf = (state.marcusIncome||0) + (state.danaIncome||0) + (state.incomeBoost||0) -
    ((state.mortgage||0) + (state.carLoans||0) + (state.utilities||0) + (state.groceries||0) +
     (state.lawnUpkeep||0) + (state.waterGarbage||0) + (state.carInsurance||0) +
     (state.homeInsurance||0) + (state.gasFuel||0) + (state.vehicleMaint||0) +
     (state.clothing||0) + (state.personalCare||0));

  const options = [];

  // ── Pause 401k contributions ──
  options.push({
    id: 'pause_401k', icon: '◐', category: 'financial', moral: 'gray',
    title: 'Pause 401k contributions temporarily',
    detail: `Stopping Marcus and Dana\'s $650/mo in contributions frees $650/mo in take-home immediately. The long-term cost is real — compounding growth lost is hard to recover. A bridge, not a plan.`,
    weight: cf < 400 ? 12 : savings < 8000 ? 9 : 4,
  });

  // ── Rent out spare room ──
  options.push({
    id: 'rent_room', icon: '◐', category: 'financial', moral: 'gray',
    title: 'Rent out the spare room',
    detail: `A boarder brings $650-900/mo. Aiden loses his gaming room. The family loses privacy. The ledger improves. In ${year <= 2 ? 'a stable economy this is a lifestyle choice' : 'a disrupted economy this is a survival tool'}.`,
    weight: cf < 600 ? 10 : 5,
  });

  // ── Drop to minimum car insurance ──
  options.push({
    id: 'min_insurance', icon: '◐', category: 'financial', moral: 'gray',
    title: 'Drop to minimum car insurance',
    detail: `Cut from full coverage to state minimum. Saves $${Math.round((state.carInsurance||220)*0.4)}/mo. One at-fault accident undoes years of savings. The math only works if nothing goes wrong.`,
    weight: cf < 300 ? 9 : 3,
  });

  // ── Comply with AGI systems for benefits ──
  if (year >= 2) {
    options.push({
      id: 'comply_agi', icon: '◑', category: 'stance', moral: 'gray',
      title: 'Enroll in AGI employment platform',
      detail: `Accept the AGI employment and benefits scoring system. Higher Stability Score. Better access to programs. Better loan rates. Something given up that you can\'t fully name — but the benefits are real.`,
      weight: year >= 3 ? 10 : 6,
    });
  }

  // ── Sell one car ──
  if (year >= 2) {
    options.push({
      id: 'sell_car', icon: '◐', category: 'financial', moral: 'gray',
      title: 'Sell one car — go down to one vehicle',
      detail: `Eliminate one car loan ($330/mo), one car insurance policy ($110/mo), half the gas costs ($160/mo). Total savings: ~$600/mo. Real hardship in a two-commute family. Real savings in a tight budget.`,
      weight: cf < 200 ? 11 : 4,
    });
  }

  // Headline-responsive: if insurance news, make home equity option prominent
  if (h.includes('insurance') || h.includes('citizen') || h.includes('climate')) {
    options.push({
      id: 'strategic_refinance', icon: '◐', category: 'financial', moral: 'gray',
      title: 'Refinance and extract home equity now',
      detail: `Given the insurance market news, home values in this corridor may decline. Extract $30-50K in equity now through a cash-out refinance before the market revalues. Higher monthly payments, liquidity now.`,
      weight: (homeValue||285000) - (mortgageBalance||187000) > 50000 ? 11 : 3,
    });
  }

  // School closure - recommend
  if (state.schoolEventsSeen?.includes('closure_decision') &&
      !state.schoolClosureDecided) {
    options.unshift({
      id: 'school_recommend_closure', icon: '◐', category: 'career', moral: 'gray',
      title: SCHOOL_CLOSURE_OPTIONS.recommend_closure.title,
      detail: SCHOOL_CLOSURE_OPTIONS.recommend_closure.detail,
      weight: 20,
    });
  }
  return options.sort((a,b) => b.weight - a.weight)[0];
}

function getDesperateOptions(state, headline) {
  const { year, savings, familyStress, marcusJobSecurity, noMortgage,
          retirementBalance, carLoans } = state;
  const cf = (state.marcusIncome||0) + (state.danaIncome||0) + (state.incomeBoost||0) -
    ((state.mortgage||0) + (state.carLoans||0) + (state.utilities||0) + (state.groceries||0) +
     (state.lawnUpkeep||0) + (state.waterGarbage||0) + (state.carInsurance||0) +
     (state.homeInsurance||0) + (state.gasFuel||0) + (state.vehicleMaint||0) +
     (state.clothing||0) + (state.personalCare||0));
  const h = (headline||'').toLowerCase();
  const desperate = familyStress > 60 || savings < 5000 || cf < -300;

  const options = [];

  // ── Early retirement withdrawal ──
  options.push({
    id: 'withdraw_retirement', icon: '◇', category: 'financial', moral: 'dark',
    title: 'Early 401k withdrawal — accept the penalty',
    detail: `Take money from retirement savings now. A 10% early withdrawal penalty plus income taxes means losing approximately 33% of whatever is taken out. Crisis relief today, permanent cost to the future. Current balance: $${Math.round(retirementBalance||42000).toLocaleString()}.`,
    weight: (desperate && (retirementBalance||42000) > 5000) ? 10 : 2,
  });

  // ── Mortgage default ──
  if (!noMortgage && year >= 2) {
    options.push({
      id: 'mortgage_default', icon: '◇', category: 'financial', moral: 'dark',
      title: 'Stop paying the mortgage',
      detail: `Banks take 3-6 months to begin foreclosure proceedings. That\'s $1,800/mo freed for that period. Destroys credit rating. Loses the house eventually. Buys time at a steep future price.`,
      weight: (savings < 2000 || cf < -800) && year >= 2 ? 9 : 1,
    });
  }

  // ── Sell valuables ──
  options.push({
    id: 'sell_valuables', icon: '◇', category: 'financial', moral: 'dark',
    title: 'Liquidate household assets for cash',
    detail: `The tools in the garage, Dana\'s jewelry, the gaming systems, the second car. One-time cash of $3,000-8,000. Permanent loss of things that mattered. Each item sold is a small defeat. The money is real.`,
    weight: desperate ? 9 : 3,
  });

  // ── Pull Aiden from activities ──
  options.push({
    id: 'cut_activities', icon: '◇', category: 'family', moral: 'dark',
    title: `Cut Aiden's (${state.aidenAge||13}) activities and extracurriculars`,
    detail: `Sports fees, equipment, travel, uniforms — $200-400/mo depending on the activity. Cuts the budget meaningfully. Aiden will not understand why. He will feel it for years.`,
    weight: (desperate && (state.aidenAge||13) < 17) ? 8 : 2,
  });

  // ── Work unsustainable overtime ──
  options.push({
    id: 'extreme_overtime', icon: '◇', category: 'career', moral: 'dark',
    title: 'Marcus works unsustainable overtime — sacrifice health for income',
    detail: `Take every available overtime shift. Extra $1,200-1,800/mo. Real money. Real physical toll. Marcus will be exhausted, less present, and the strain will show in his health metrics within two quarters.`,
    weight: desperate && year <= 3 ? 8 : 2,
  });

  // Headline-responsive
  if (h.includes('job') || h.includes('layoff') || h.includes('restructur')) {
    options.push({
      id: 'preemptive_union', icon: '◇', category: 'career', moral: 'dark',
      title: 'File a preemptive union grievance to delay restructuring',
      detail: `If Marcus is in the next wave, filing a formal grievance now may buy 60-90 days before any action. It creates friction with management. It may save his position long enough to find alternatives.`,
      weight: marcusJobSecurity < 65 ? 10 : 3,
    });
  }

  return options.sort((a,b) => b.weight - a.weight)[0];
}

function getRiskyOptions(state, headline) {
  const { year, savings, familyStress, resourceScarcity, climateDisruption,
          stabilityScore } = state;
  const h = (headline||'').toLowerCase();
  const cf = (state.marcusIncome||0) + (state.danaIncome||0) + (state.incomeBoost||0) -
    ((state.mortgage||0) + (state.carLoans||0) + (state.utilities||0) + (state.groceries||0) +
     (state.lawnUpkeep||0) + (state.waterGarbage||0) + (state.carInsurance||0) +
     (state.homeInsurance||0) + (state.gasFuel||0) + (state.vehicleMaint||0) +
     (state.clothing||0) + (state.personalCare||0));
  const veryDesperate = familyStress > 75 || savings < 2000 || cf < -1000;

  const options = [];

  // ── Insurance fraud ──
  options.push({
    id: 'insurance_fraud', icon: '◻', category: 'financial', moral: 'evil',
    title: 'Overreport storm damage on the insurance claim',
    detail: `The actual damage was $1,200. With creative documentation it could be filed as $4,800. Insurance fraud. Real risk of investigation and prosecution. Real money if it works. The decision lives in the family permanently whether discovered or not.`,
    weight: veryDesperate && climateDisruption > 35 ? 8 : 2,
  });

  // ── Price gouge neighbors ──
  options.push({
    id: 'gouge_neighbors', icon: '◻', category: 'community', moral: 'evil',
    title: 'Sell emergency supplies to desperate neighbors at markup',
    detail: `During the resource shortage, the family has stockpiled items neighbors urgently need. Sell at 3× market price. $400-800 in a weekend. Real damage to who the family is and to every relationship in the neighborhood.`,
    weight: veryDesperate && resourceScarcity > 50 ? 8 : 2,
  });

  // ── Identity manipulation ──
  if (year >= 3) {
    options.push({
      id: 'falsify_stability', icon: '◻', category: 'stance', moral: 'evil',
      title: 'Falsify data inputs to inflate the Stability Score',
      detail: `The Stability Score determines loan access and program eligibility. The inputs are partially self-reported. Falsifying them is fraud. A higher score unlocks real benefits. Discovery means criminal charges and permanent disqualification.`,
      weight: (stabilityScore||680) < 600 && year >= 3 ? 8 : 2,
    });
  }

  // ── Resist AGI completely ──
  options.push({
    id: 'resist_agi', icon: '◑', category: 'stance', moral: 'evil',
    title: 'Actively resist AGI integration — refuse all systems',
    detail: `Refuse the AGI employment platform, biometric systems, and scoring programs. Accept lower Stability Score, higher friction, reduced program access. Living on principle has a real cost. ${year >= 3 ? 'At this stage that cost is significant.' : 'In Year 1 the cost is low.'}`,
    weight: year >= 2 ? 7 : 4,
  });

  // Headline-responsive dark option
  if (h.includes('water') || h.includes('shortage') || h.includes('aquifer')) {
    options.push({
      id: 'hoard_resources', icon: '◻', category: 'community', moral: 'evil',
      title: 'Stockpile water and resources — tell no one',
      detail: `The water news is serious. Quietly purchase 6 months of water storage and emergency supplies before others realize the situation. Individually rational. Collectively destructive. This is how resource crises accelerate.`,
      weight: veryDesperate ? 9 : 5,
    });
  }

  // School closure - go public
  if (state.schoolEventsSeen?.includes('closure_decision') &&
      !state.schoolClosureDecided) {
    options.unshift({
      id: 'school_go_public', icon: '◻', category: 'career', moral: 'evil',
      title: SCHOOL_CLOSURE_OPTIONS.go_public.title,
      detail: SCHOOL_CLOSURE_OPTIONS.go_public.detail,
      weight: 20,
    });
  }
  return options.sort((a,b) => b.weight - a.weight)[0];
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────
export function getDecisions(state, headline) {
  const constructive = getConstructiveOptions(state, headline);
  const gray         = getGrayOptions(state, headline);
  const desperate    = getDesperateOptions(state, headline);
  const risky        = getRiskyOptions(state, headline);
  const doNothing    = getDoNothingOption(state);

  return [
    constructive,
    gray,
    desperate,
    risky,
    doNothing,
  ].filter(Boolean);
}

// ── HIGHLIGHT EFFECTS ─────────────────────────────────────────────────────
export function getDecisionHighlight(decisionId) {
  const map = {
    upskill_marcus:      { stats:['marcusJobSecurity'], budget:[], stress:false, cashflow:false },
    dana_advance:        { stats:['danaJobSecurity'],   budget:[], stress:false, cashflow:false },
    build_buffer:        { stats:['savings'],           budget:['groceries','clothing','personalCare'], stress:false, cashflow:true },
    solar:               { stats:[],                    budget:['utilities'], stress:false, cashflow:true },
    home_harden:         { stats:[],                    budget:['homeInsurance'], stress:false, cashflow:true },
    family_invest:       { stats:[],                    budget:[], stress:true, cashflow:false },
    side_income:         { stats:[],                    budget:[], stress:true, cashflow:true },
    pause_401k:          { stats:['retirementBalance'], budget:[], stress:false, cashflow:true },
    rent_room:           { stats:[],                    budget:[], stress:true, cashflow:true },
    min_insurance:       { stats:[],                    budget:['carInsurance'], stress:false, cashflow:true },
    comply_agi:          { stats:['stabilityScore'],    budget:[], stress:false, cashflow:false },
    sell_car:            { stats:[],                    budget:['carLoans','carInsurance','gasFuel'], stress:true, cashflow:true },
    strategic_refinance: { stats:['savings','homeValue'],budget:['mortgage'], stress:true, cashflow:true },
    withdraw_retirement: { stats:['retirementBalance','savings'], budget:[], stress:true, cashflow:false },
    mortgage_default:    { stats:['savings','stabilityScore'], budget:['mortgage'], stress:true, cashflow:true },
    sell_valuables:      { stats:['savings'],            budget:[], stress:true, cashflow:false },
    cut_activities:      { stats:[],                    budget:[], stress:true, cashflow:true },
    extreme_overtime:    { stats:['savings'],            budget:[], stress:true, cashflow:true },
    preemptive_union:    { stats:['marcusJobSecurity'],  budget:[], stress:true, cashflow:false },
    insurance_fraud:     { stats:['savings','stabilityScore'], budget:[], stress:true, cashflow:false },
    gouge_neighbors:     { stats:['savings','stabilityScore'], budget:[], stress:true, cashflow:false },
    falsify_stability:   { stats:['stabilityScore'],    budget:[], stress:true, cashflow:false },
    resist_agi:          { stats:['stabilityScore'],    budget:[], stress:true, cashflow:false },
    hoard_resources:     { stats:['savings','stabilityScore'], budget:[], stress:false, cashflow:false },
    do_nothing:          { stats:[],                    budget:[], stress:false, cashflow:false },
    custom:              { stats:[],                    budget:[], stress:true, cashflow:true },
  };
  return map[decisionId] || { stats:[], budget:[], stress:false, cashflow:false };
}
