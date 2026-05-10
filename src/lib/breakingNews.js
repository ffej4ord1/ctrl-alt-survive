// ── BREAKING NEWS ALERT SYSTEM ────────────────────────────────────────────
// Full-screen alerts that fire randomly between turns
// Calibrated by year — Year 1 alarming but survivable, Year 4 potentially catastrophic

export const BREAKING_ALERTS = [

  // ══ YEAR 1 ══════════════════════════════════════════════════════════════
  {
    id: "bn_y1_water_authority",
    year: 1, minQuarter: 2,
    headline: "BREAKING: Seminole County Water Authority announces AGI monitoring expansion — 40% of field positions under review",
    detail: "The authority's board voted 4-3 to expand AI monitoring contracts. A technical report warning of aquifer stress submitted by senior staff was tabled pending further review.",
    familyImpact: "Marcus submitted that report. He is now watching it be ignored by the board he briefed three weeks ago.",
    pressureEffects: { agiDisruption: 2, governanceShift: 3 },
    familyEffects: { marcusJobSecurity: -8, marcusStress: 12, familyStress: 5 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y1_duke_rates",
    year: 1, minQuarter: 3,
    headline: "BREAKING: Duke Energy files for 22% residential rate increase — cites data center infrastructure investment",
    detail: "The Florida Public Service Commission will hold hearings but is expected to approve. The increase would take effect within 90 days. Low-income assistance programs are being reduced simultaneously.",
    familyImpact: "The Henderson family's $320/month electric bill becomes approximately $390/month if approved. That is $840 per year that was not in the budget.",
    pressureEffects: { resourceScarcity: 3, governanceShift: 2 },
    familyEffects: { utilities: 35, familyStress: 4 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y1_iran_oil",
    year: 1, minQuarter: 2,
    headline: "BREAKING: Iran under missile attack — Strait of Hormuz transit suspended, oil futures up 18% overnight",
    detail: "The closure of the world's most critical oil chokepoint has sent markets into emergency mode. Analysts warn $6 gasoline is possible within 30 days if the closure holds. The US Strategic Petroleum Reserve has limited capacity to offset a sustained disruption.",
    familyImpact: "At current consumption, an 18% fuel price increase costs the Henderson family approximately $58 more per month. If prices hold at $6/gallon, that becomes $193/month additional — before the grocery and utility cascades hit.",
    pressureEffects: { geopoliticalWar: 8, resourceScarcity: 5 },
    familyEffects: { gasFuel: 58, familyStress: 6 },
    fuelEffect: 0.55, groceryEffect: 15,
  },
  {
    id: "bn_y1_insurance_exit",
    year: 1, minQuarter: 3,
    headline: "BREAKING: State Farm announces immediate halt to all new Florida homeowner policies — 180,000 renewal notices being mailed",
    detail: "State Farm joins Allstate, Farmers, and six regional insurers in exiting the Florida market. Citizens Insurance, the state-backed insurer of last resort, is now carrying more policies than its reinsurance agreements can support.",
    familyImpact: "If the Henderson family's insurer follows, their replacement policy through Citizens Insurance will cost an estimated $2,400-3,200 more per year. The mortgage requires continuous coverage.",
    pressureEffects: { climateDisruption: 4, resourceScarcity: 3 },
    familyEffects: { homeInsurance: 55, familyStress: 7, homeValue: -12000 },
    fuelEffect: 0, groceryEffect: 0,
  },

  // ══ YEAR 2 ══════════════════════════════════════════════════════════════
  {
    id: "bn_y2_aquifer_warning",
    year: 2, minQuarter: 1,
    headline: "BREAKING: Floridan Aquifer reaches critical threshold — saltwater intrusion detected in 3 Seminole County monitoring wells",
    detail: "The St. Johns River Water Management District has confirmed saltwater intrusion in monitoring wells near Lake Monroe and two sites in eastern Seminole County. Once saltwater enters the freshwater aquifer, the process is effectively irreversible. The district is recommending a 30% reduction in withdrawal permits. No action has been taken.",
    familyImpact: "Marcus Henderson has been monitoring these wells for 18 months. He submitted his fifth internal report on this risk last quarter. The report was filed. A boil-water advisory for parts of the county may follow within 12-18 months.",
    pressureEffects: { resourceScarcity: 7, climateDisruption: 3 },
    familyEffects: { marcusStress: 15, familyStress: 6, waterGarbage: 20 },
    fuelEffect: 0, groceryEffect: 8,
  },
  {
    id: "bn_y2_school_cuts",
    year: 2, minQuarter: 2,
    headline: "BREAKING: Seminole County School District announces $47M budget reduction — 340 positions eliminated including administrative consolidation",
    detail: "The district cited declining property tax revenue and state funding cuts. The consolidation plan reduces the number of vice principal positions from 64 to 41 across the district. Affected employees will be notified within 30 days.",
    familyImpact: "Dana Henderson is one of 64 vice principals in Seminole County. Twenty-three positions are being eliminated. She does not yet know if hers is among them.",
    pressureEffects: { governanceShift: 5, agiDisruption: 3 },
    familyEffects: { danaJobSecurity: -18, danaStress: 20, familyStress: 12 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y2_heat_deaths",
    year: 2, minQuarter: 3,
    headline: "BREAKING: 34 heat-related deaths confirmed in Central Florida this week — majority in homes where power was disconnected for non-payment",
    detail: "The Orange-Seminole County medical examiner has confirmed 34 deaths attributable to heat exposure during this week's grid stress event. Duke Energy data shows 4,200 residential disconnections in the affected zip codes in the 30 days prior. The utility is legally permitted to disconnect for non-payment. The grid stress was caused by data center peak demand during the same hours.",
    familyImpact: "The Henderson family's utility bill is current. Their neighbor three doors down received a disconnection notice last month. They do not know if she is okay.",
    pressureEffects: { climateDisruption: 6, governanceShift: 4, apocalypticBelief: 4 },
    familyEffects: { familyStress: 10, aidenStress: 8 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y2_market_correction",
    year: 2, minQuarter: 1,
    headline: "BREAKING: S&P 500 drops 19% in single session — AI valuation collapse triggers circuit breakers three times",
    detail: "A leaked internal analysis from a major AI lab suggesting that AGI capability timelines have been significantly overstated triggered the fastest single-session market decline since 2020. The NASDAQ lost 24%. Retirement accounts across the country lost an estimated $4.2 trillion in paper value today.",
    familyImpact: "The Henderson family's 401k balance loses approximately 19% of its value today. At their current balance, that is a paper loss of approximately $7,980. The account is already significantly underfunded for Marcus's age.",
    pressureEffects: { governanceShift: 5, agiDisruption: -3, apocalypticBelief: 5 },
    familyEffects: { retirementBalance: -8000, familyStress: 8, stabilityScore: -30 },
    fuelEffect: 0, groceryEffect: 0,
  },

  // ══ YEAR 3 ══════════════════════════════════════════════════════════════
  {
    id: "bn_y3_nursing_home",
    year: 3, minQuarter: 1,
    headline: "BREAKING: 11 deaths at Longwood Care Center after 16-hour power failure — backup generator fuel ran out at hour 9",
    detail: "Eleven residents of the Longwood Care Center died from heat exposure after the facility's backup generator ran out of fuel during a planned grid load-shedding event. Duke Energy's load management protocol prioritizes commercial and data center contracts over residential and small commercial accounts. The facility was classified as small commercial. State regulators are investigating.",
    familyImpact: "Marcus Henderson's mother is in a care facility in Casselberry, 7 miles from Longwood. He does not know if her facility has adequate generator fuel. He has never thought to ask until now.",
    pressureEffects: { climateDisruption: 5, governanceShift: 6, apocalypticBelief: 6 },
    familyEffects: { familyStress: 15, marcusStress: 18 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y3_boil_water",
    year: 3, minQuarter: 2,
    headline: "BREAKING: Countywide boil-water advisory issued for 340,000 Seminole County residents — indefinite duration",
    detail: "The Seminole County Water Authority has issued an indefinite boil-water advisory following confirmed E. coli contamination at the North Orlando Treatment Facility. The contamination is linked to reduced flow pressure in the distribution system — a consequence of increased withdrawal rates for data center cooling operations upstream. The advisory has no projected end date.",
    familyImpact: "The Henderson family should not use tap water for drinking, cooking, or brushing teeth until further notice. Bottled water for a family of four costs approximately $60-80/week. Marcus has been at the treatment facility for 22 hours.",
    pressureEffects: { resourceScarcity: 8, governanceShift: 5 },
    familyEffects: { waterGarbage: 40, familyStress: 12, marcusStress: 20, savings: -300 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y3_hurricane",
    year: 3, minQuarter: 3,
    headline: "BREAKING: Category 4 hurricane makes landfall 60 miles south of Orlando — Seminole County under mandatory evacuation order",
    detail: "Hurricane Delphine made landfall near Fort Pierce with 145mph sustained winds, making it the strongest storm to hit Central Florida in 40 years. The expanded storm surge zone and inland wind damage projections have triggered mandatory evacuation orders for Seminole County's eastern communities including Winter Springs and Oviedo. Shelters are opening in Alachua and Marion counties.",
    familyImpact: "The Henderson family must evacuate. Hotel availability within 300 miles is essentially zero. Marcus and Dana need to decide in the next two hours where to go and what to take. The house will be unsupervised for an unknown duration.",
    pressureEffects: { climateDisruption: 9, resourceScarcity: 5 },
    familyEffects: { familyStress: 20, savings: -2500, houseStress: 25, homeValue: -25000 },
    fuelEffect: 0.30, groceryEffect: 30,
  },
  {
    id: "bn_y3_water_company_ai",
    year: 3, minQuarter: 1,
    headline: "BREAKING: Seminole County Water Authority announces full AGI operations transition — human field staff reduced by 60%",
    detail: "The authority's board approved a contract with AquaAI Systems to assume operational management of the county's water distribution network. The AI system will handle monitoring, fault detection, chemical management, and routine maintenance dispatch. Human staff will be reduced from 340 to 136 over 18 months. Affected employees will receive 90 days notice.",
    familyImpact: "Marcus Henderson is Senior Operations Specialist at the North Orlando Treatment Facility. His position is classified as Tier 2 operational — among the categories under review. He has not received notice. He knows four colleagues who have.",
    pressureEffects: { agiDisruption: 7, governanceShift: 4 },
    familyEffects: { marcusJobSecurity: -20, marcusStress: 22, familyStress: 14 },
    fuelEffect: 0, groceryEffect: 0,
  },

  // ══ YEAR 4 ══════════════════════════════════════════════════════════════
  {
    id: "bn_y4_gas_crisis",
    year: 4, minQuarter: 1,
    headline: "BREAKING: National average gas price hits $6.47 — trucking industry suspends non-essential deliveries, grocery shelves emptying",
    detail: "The combination of Middle East conflict disruption and domestic refinery capacity constraints has pushed retail gasoline to $6.47 nationally — $7.20 in Florida due to the state's import dependency. The American Trucking Association has issued guidance allowing members to suspend deliveries of non-essential goods. Grocery store managers are reporting shelf gaps in non-perishables.",
    familyImpact: "The Henderson family spends approximately $160/month on fuel under normal conditions. At $7.20/gallon their monthly fuel cost is approximately $576. The grocery situation is separate — Marcus needs to go to Publix today, before the shelves get worse.",
    pressureEffects: { geopoliticalWar: 7, resourceScarcity: 8 },
    familyEffects: { gasFuel: 250, groceries: 180, familyStress: 15, savings: -400 },
    fuelEffect: 1.20, groceryEffect: 45,
  },
  {
    id: "bn_y4_ubi_crisis",
    year: 4, minQuarter: 2,
    headline: "BREAKING: UBI program faces insolvency — Congress debates 40% reduction as AGI transaction tax revenue falls short of projections",
    detail: "The $1,400/month Universal Basic Income program, signed into law 18 months ago, is facing a funding crisis. The AGI transaction tax that funds it has generated 40% less revenue than projected because AI companies have restructured their operations to minimize taxable AGI-generated revenue. Congress is debating a reduction to $840/month effective next quarter.",
    familyImpact: "The Henderson family currently receives $2,800/month in UBI income. If reduced to $840/month per adult, that becomes $1,680/month — a loss of $1,120/month in household income that was already in the budget.",
    pressureEffects: { governanceShift: 8, apocalypticBelief: 5 },
    familyEffects: { familyStress: 12, stabilityScore: -40 },
    fuelEffect: 0, groceryEffect: 0,
  },
  {
    id: "bn_y4_water_undrinkable",
    year: 4, minQuarter: 2,
    headline: "BREAKING: EPA declares Seminole County tap water unsafe for consumption — reverse osmosis or bottled water required indefinitely",
    detail: "The Environmental Protection Agency has issued a formal declaration that Seminole County municipal tap water does not meet safe drinking standards due to combined saltwater intrusion and treatment chemical imbalances caused by reduced flow pressure. Boiling is not sufficient. Residents must use reverse osmosis filtration or bottled water. No timeline for remediation has been provided.",
    familyImpact: "The Henderson family needs a reverse osmosis system ($400 installation, $60/month) or must buy bottled water ($60-80/week for a family of four). This is not a temporary inconvenience — the EPA declaration has no end date. Marcus has been writing about this risk for three years.",
    pressureEffects: { resourceScarcity: 9, governanceShift: 6 },
    familyEffects: { waterGarbage: 65, familyStress: 14, savings: -400 },
    fuelEffect: 0, groceryEffect: 0,
  },

  // ══ YEAR 5 ══════════════════════════════════════════════════════════════
  {
    id: "bn_y5_power_rationing",
    year: 5, minQuarter: 1,
    headline: "BREAKING: Florida governor declares energy emergency — mandatory residential power rationing 2pm-8pm daily statewide",
    detail: "Governor Martinez has declared a state energy emergency and authorized mandatory residential power rationing during peak hours. Households may not operate air conditioning, electric water heaters, or major appliances between 2pm and 8pm. Enforcement will be through smart meter monitoring with automatic disconnection for violations. Hospitals, nursing homes, and critical facilities are exempt. Residential customers are not.",
    familyImpact: "Central Florida in summer without air conditioning between 2pm and 8pm means indoor temperatures reaching 95-105 degrees Fahrenheit during those hours. For healthy adults this is miserable. For elderly family members, young children, or anyone with a health condition, it is dangerous. The Henderson family needs to think about Aiden, who has asthma.",
    pressureEffects: { climateDisruption: 8, governanceShift: 9, apocalypticBelief: 7 },
    familyEffects: { familyStress: 20, aidenStress: 15, savings: -600 },
    fuelEffect: 0, groceryEffect: 20,
  },
  {
    id: "bn_y5_tax_collapse",
    year: 5, minQuarter: 2,
    headline: "BREAKING: Seminole County declares fiscal emergency — 30% across-the-board service cuts effective immediately",
    detail: "Seminole County has declared a fiscal emergency following a collapse in property tax revenue driven by foreclosures, abandoned properties, and assessed value declines. Services being cut immediately include reduced school operating hours, library closures, park maintenance suspension, and road repair moratorium. The water authority faces a 25% budget reduction.",
    familyImpact: "Dana Henderson's school district is a direct casualty — reduced operating hours means reduced administrative staffing. Marcus's water authority faces its own budget crisis on top of the operational changes already underway. Both jobs are now under renewed pressure from a different direction.",
    pressureEffects: { governanceShift: 10, agiDisruption: 3 },
    familyEffects: { marcusJobSecurity: -12, danaJobSecurity: -15, familyStress: 18 },
    fuelEffect: 0, groceryEffect: 0,
  },
];

// ── SELECT ALERT FOR THIS QUARTER ─────────────────────────────────────────
export function selectBreakingAlert(state) {
  const eligible = BREAKING_ALERTS.filter(a => {
    const yearMatch    = a.year <= state.year;
    const quarterMatch = !(a.year === state.year && a.minQuarter > state.quarter);
    const notSeen      = !(state.seenAlerts||[]).includes(a.id);
    return yearMatch && quarterMatch && notSeen;
  });

  if (eligible.length === 0) return null;

  // Weight toward alerts matching dominant pressure
  const agi  = state.agiDisruption   || 12;
  const war  = state.geopoliticalWar || 22;
  const res  = state.resourceScarcity|| 28;
  const cli  = state.climateDisruption||35;
  const gov  = state.governanceShift || 30;

  const weights = eligible.map(a => {
    let w = 5;
    if (a.pressureEffects?.agiDisruption    && agi > 40)  w += 4;
    if (a.pressureEffects?.geopoliticalWar  && war > 35)  w += 4;
    if (a.pressureEffects?.resourceScarcity && res > 45)  w += 4;
    if (a.pressureEffects?.climateDisruption&& cli > 50)  w += 4;
    if (a.pressureEffects?.governanceShift  && gov > 45)  w += 4;
    // Earlier years get higher weight to preserve narrative sequence
    if (a.year < state.year) w += 3;
    return w;
  });

  const total   = weights.reduce((s,w) => s+w, 0);
  let   rand    = Math.random() * total;
  for (let i = 0; i < eligible.length; i++) {
    rand -= weights[i];
    if (rand <= 0) return eligible[i];
  }
  return eligible[eligible.length - 1];
}

// Apply breaking alert effects to state
export function applyAlertEffects(state, alert) {
  if (!alert) return state;
  let next = { ...state, seenAlerts: [...(state.seenAlerts||[]), alert.id] };

  const p = alert.pressureEffects || {};
  const f = alert.familyEffects   || {};

  if (p.agiDisruption)    next.agiDisruption    = Math.min(100,(next.agiDisruption||0)    +p.agiDisruption);
  if (p.resourceScarcity) next.resourceScarcity = Math.min(100,(next.resourceScarcity||0) +p.resourceScarcity);
  if (p.climateDisruption)next.climateDisruption= Math.min(100,(next.climateDisruption||0)+p.climateDisruption);
  if (p.geopoliticalWar)  next.geopoliticalWar  = Math.min(100,(next.geopoliticalWar||0)  +p.geopoliticalWar);
  if (p.governanceShift)  next.governanceShift  = Math.min(100,(next.governanceShift||0)  +p.governanceShift);
  if (p.apocalypticBelief)next.apocalypticBelief= Math.min(100,(next.apocalypticBelief||0)+p.apocalypticBelief);

  if (f.savings)           next.savings           = Math.max(0,  (next.savings||0)           +f.savings);
  if (f.marcusJobSecurity) next.marcusJobSecurity = Math.min(100,Math.max(0,(next.marcusJobSecurity||95)+f.marcusJobSecurity));
  if (f.danaJobSecurity)   next.danaJobSecurity   = Math.min(100,Math.max(0,(next.danaJobSecurity||90)  +f.danaJobSecurity));
  if (f.familyStress)      next.familyStress      = Math.min(100,Math.max(0,(next.familyStress||22)     +f.familyStress));
  if (f.marcusStress)      next.marcusStress      = Math.min(100,Math.max(0,(next.marcusStress||20)     +f.marcusStress));
  if (f.danaStress)        next.danaStress        = Math.min(100,Math.max(0,(next.danaStress||20)       +f.danaStress));
  if (f.aidenStress)       next.aidenStress       = Math.min(100,Math.max(0,(next.aidenStress||10)      +f.aidenStress));
  if (f.homeValue)         next.homeValue         = Math.max(0,  (next.homeValue||285000)               +f.homeValue);
  if (f.homeInsurance)     next.homeInsurance     = Math.max(0,  (next.homeInsurance||160)              +f.homeInsurance);
  if (f.utilities)         next.utilities         = Math.max(0,  (next.utilities||320)                  +f.utilities);
  if (f.waterGarbage)      next.waterGarbage      = Math.max(0,  (next.waterGarbage||85)                +f.waterGarbage);
  if (f.gasFuel)           next.gasFuel           = Math.max(0,  (next.gasFuel||320)                    +f.gasFuel);
  if (f.groceries)         next.groceries         = Math.max(0,  (next.groceries||1200)                 +f.groceries);
  if (f.retirementBalance) next.retirementBalance = Math.max(0,  (next.retirementBalance||42000)        +f.retirementBalance);
  if (f.stabilityScore)    next.stabilityScore    = Math.min(1000,Math.max(0,(next.stabilityScore||680) +f.stabilityScore));
  if (f.houseStress)       next.houseStress       = Math.min(100,Math.max(0,(next.houseStress||15)      +f.houseStress));

  return next;
}
