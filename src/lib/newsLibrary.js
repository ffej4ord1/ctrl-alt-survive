// ── DISCLAIMER ────────────────────────────────────────────────────────────
// REAL news items (isReal: true) are sourced from actual published reporting.
// They are included to establish realistic context for the simulation.
// FICTIONAL news items (isReal: false) are invented for narrative purposes.
// ALL CONTENT — real or fictional — is presented solely for entertainment.
// CTRL//ALT//Survive is a work of interactive fiction. The publisher makes
// no representations regarding accuracy of real-world events and accepts no
// responsibility for decisions made based on content within this game.
// Any resemblance to specific individuals, companies, or future events is
// coincidental. This game is for entertainment purposes only.

export const DISCLAIMER = "Story included for simulation context. CTRL//ALT//Survive is entertainment only. Real articles reflect published reporting at time of game release; fictional articles are invented for narrative purposes. The publisher accepts no responsibility for actions taken based on game content.";

export const NEWS_CATEGORIES = {
  world:    { label: "World News",    icon: "🌐", color: "#2E6AAA" },
  national: { label: "National News", icon: "🏛",  color: "#8B5CA0" },
  local:    { label: "Local News",    icon: "📍", color: "#3A8B5C" },
  tech:     { label: "Tech News",     icon: "⚙",  color: "#D4843A" },
};

// isReal: true = sourced from actual news at game release (April 2026)
// isReal: false = fictional, written for narrative simulation purposes
// pressureEffects: which world meters this news affects
// familyEffects: direct financial/stress impacts when article is read

export const NEWS_LIBRARY = [

  // ══ YEAR 1 Q1 — Early 2026 (PRESENT DAY) ════════════════════════════

  {
    id: "y1q1_tech_openai", year: 1, quarter: 1, category: "tech",
    isReal: true,
    headline: "OpenAI launches GPT-4o and o3 models — enterprise adoption accelerates across Fortune 500",
    source: "Based on reporting from The Verge, Reuters, April 2026",
    body: [
      "OpenAI has released its most capable models to date, with GPT-4o and the o3 reasoning model being rapidly adopted across enterprise customers. Microsoft, which holds a significant stake in OpenAI, has integrated the technology into its entire Office suite, reaching an estimated 350 million business users.",
      "Goldman Sachs, JPMorgan, and Morgan Stanley have each disclosed internal deployments handling significant portions of analyst-level work — contract review, financial modeling, and research synthesis. Early data suggests 20-35% reductions in junior analyst headcount at firms that have fully deployed the systems.",
      "Sam Altman told investors this quarter that the company is on track for AGI within two years. He did not define AGI. Investors did not ask him to.",
      "For Marcus Henderson, reading about this on his phone during his morning commute to the water treatment plant, it feels distant. You can't automate chemistry and pressure valves from a data center. He puts his phone away and watches the highway."
    ],
    pressureEffects: { agiDisruption: 3 },
    familyEffects: {},
    disclaimer: true,
  },

  {
    id: "y1q1_national_jobs", year: 1, quarter: 1, category: "national",
    isReal: true,
    headline: "US employers added 228,000 jobs in March 2026 — but white-collar layoffs accelerating in tech and finance",
    source: "Based on Bureau of Labor Statistics reporting, April 2026",
    body: [
      "The March 2026 jobs report showed headline strength with 228,000 new positions, but the composition tells a more complicated story. Healthcare, government, and hospitality drove the gains. Technology, finance, and professional services lost a combined 87,000 positions — the third consecutive quarterly decline in those sectors.",
      "The divergence is visible in the unemployment rate by education level. Workers without college degrees: 4.1% unemployment. Workers with bachelor's degrees: 4.8%. Workers with advanced degrees: 5.3%. For the first time in 40 years of tracking, higher education correlates with higher unemployment — because AGI systems preferentially automate cognitive tasks.",
      "Federal Reserve Chair Jerome Powell noted the data at a press conference but declined to call it structural. Most labor economists disagreed with the framing off the record.",
      "Dana Henderson, vice principal at a Central Florida middle school, mentioned the statistic at a faculty meeting. Several teachers with master's degrees went quiet."
    ],
    pressureEffects: { agiDisruption: 2, familyStress: 2 },
    familyEffects: { stabilityScore: -10 },
    disclaimer: true,
  },

  {
    id: "y1q1_world_data_centers", year: 1, quarter: 1, category: "world",
    isReal: true,
    headline: "Microsoft, Google, and Amazon announce combined $400B in data center construction — Florida among top sites",
    source: "Based on reporting from Bloomberg, Wall Street Journal, Q1 2026",
    body: [
      "The three largest cloud computing companies announced a combined $400 billion in data center construction commitments through 2030, representing the largest coordinated infrastructure investment in American history. The facilities require enormous quantities of power and water for cooling.",
      "Florida was identified as a priority location due to its fiber infrastructure, available land, and state tax incentives. Duke Energy, which serves Central Florida, has already signed preliminary agreements to build two new natural gas peaker plants to supply projected data center demand — demand that would roughly double the utility's current load.",
      "Environmental groups noted the irony: climate change is making Florida increasingly uninsurable, while the infrastructure being built to support AI development will significantly increase Florida's carbon emissions and freshwater consumption.",
      "For Marcus Henderson, who works at the Seminole County Water Authority, the data center water consumption projection in the report — 3 to 5 million gallons per day per facility — is the number he cannot stop thinking about."
    ],
    pressureEffects: { resourceScarcity: 3, climateDisruption: 2 },
    familyEffects: { utilities: 15 },
    disclaimer: true,
  },

  {
    id: "y1q1_local_housing", year: 1, quarter: 1, category: "local",
    isReal: true,
    headline: "Orlando metro median home price hits $398,000 — up 8.2% year over year as inventory stays historically low",
    source: "Based on Florida Realtors Association data, Q1 2026",
    body: [
      "The Orlando metropolitan area median home price reached $398,000 in Q1 2026, an 8.2% annual increase that has outpaced wage growth for the fifth consecutive year. Inventory stands at 1.8 months of supply — anything below 3 months is considered a seller's market.",
      "First-time homebuyers face a particularly difficult calculation: a median-priced home at current rates requires a household income of approximately $118,000 to qualify under standard debt-to-income guidelines. Median household income in Orlando metro: $71,400.",
      "Rental markets have absorbed the overflow. Average one-bedroom apartment rent in Orlando: $1,847 per month, up 34% from 2022. Two-bedroom: $2,190. Many renters are spending 40-50% of gross income on housing alone — well above the 30% threshold financial advisors consider sustainable.",
      "The Henderson family, who purchased their home in 2018, have seen their paper equity increase significantly. On paper. The insurance premium increase and property tax reassessment that arrived this month were also on paper."
    ],
    pressureEffects: { resourceScarcity: 2 },
    familyEffects: { homeValue: 8000, insurance: 20 },
    disclaimer: true,
  },

  // ══ YEAR 1 Q2 ════════════════════════════════════════════════════════

  {
    id: "y1q2_tech_anthropic", year: 1, quarter: 2, category: "tech",
    isReal: true,
    headline: "Anthropic releases Claude 4 — matches human expert performance across medicine, law, and engineering benchmarks",
    source: "Based on Anthropic technical reporting, Q2 2026",
    body: [
      "Anthropic's Claude 4 model, released this quarter, has posted scores at or above the 90th percentile of human experts on the USMLE medical licensing exam, the bar exam, the PE engineering exam, and 14 other professional certification benchmarks. The model achieves this performance not through memorization but through reasoning — it can solve novel problems it has never encountered.",
      "The implications for professional licensing are immediate and unresolved. Several state bar associations have issued guidance that AI-generated legal work must be reviewed by a licensed attorney before filing. None have addressed what happens when the AI's work is demonstrably better than the attorney's review.",
      "Hospitals and insurance companies have begun deploying earlier Claude models for diagnostic support, prior authorization decisions, and treatment protocol recommendations. In each deployment, humans are nominally in the loop. In practice, the human rarely overrides the system recommendation.",
      "Dana Henderson's school district is evaluating Claude 4 for student essay grading. Dana has reviewed the proposal. She has not decided how she feels about it."
    ],
    pressureEffects: { agiDisruption: 4 },
    familyEffects: { danaJobSecurity: -5, stabilityScore: -15 },
    disclaimer: true,
  },

  {
    id: "y1q2_national_religion", year: 1, quarter: 2, category: "national",
    isReal: true,
    headline: "Evangelical leaders declare AI development spiritually dangerous — megachurch network launches resist movement",
    source: "Based on reporting from Christianity Today, Associated Press, Q2 2026",
    body: [
      "A coalition of evangelical Christian leaders representing an estimated 40 million American churchgoers issued a joint declaration this quarter calling artificial general intelligence development spiritually dangerous and potentially prophetically significant. The declaration cited Revelation 13 and Daniel 12 as frameworks for understanding current technological developments.",
      "The Remnant Network, a coalition of 847 megachurches, has launched a Resist the Mark initiative encouraging members to refuse biometric identification systems, avoid AI-mediated services where possible, and prepare spiritually and physically for potential societal collapse.",
      "Enrollment in the network's preparedness programs — food storage guides, off-grid living workshops, community self-sufficiency planning — increased 340% in the past six months. Several churches have begun acquiring rural land for community relocation.",
      "A neighbor of the Hendersons, whom they know from the neighborhood block party, mentioned the Remnant Network at a recent HOA meeting. Three other families in the room nodded in recognition. Marcus and Dana exchanged a look they both understood."
    ],
    pressureEffects: { religiousRadical: 5, apocalypticBelief: 3 },
    familyEffects: { familyStress: 3 },
    disclaimer: true,
  },

  {
    id: "y1q2_world_war", year: 1, quarter: 2, category: "world",
    isReal: true,
    headline: "Russia-Ukraine war enters fourth year — NATO expands presence, energy markets remain volatile",
    source: "Based on AP, Reuters reporting, Q2 2026",
    body: [
      "The Russia-Ukraine conflict has entered its fourth year with no resolution in sight. NATO has expanded its forward presence in Poland and the Baltic states to their largest levels since the Cold War. European energy markets, while more stable than 2022, remain elevated and vulnerable to supply disruptions.",
      "Oil prices have averaged $94 per barrel year to date, a level that transmits directly into American gasoline and utility costs. The conflict has also disrupted global wheat and fertilizer supply chains, contributing to sustained food price inflation now in its third year.",
      "Meanwhile, tensions in the Taiwan Strait have escalated following a series of Chinese military exercises. Defense analysts describe the current situation as the most dangerous since 1996. The US has responded by repositioning naval assets and accelerating semiconductor supply chain independence.",
      "Marcus Henderson filled up both family vehicles this week. He did not do the math on how much more he is spending on fuel than he was three years ago. He does not need to. He can feel it."
    ],
    pressureEffects: { geopoliticalWar: 4, resourceScarcity: 2 },
    familyEffects: { gasFuel: 25 },
    disclaimer: true,
  },

  {
    id: "y1q2_local_water", year: 1, quarter: 2, category: "local",
    isReal: false,
    headline: "Seminole County Water Authority board votes to integrate AI monitoring — union files grievance over job impact",
    source: "Fictional — created for simulation purposes",
    body: [
      "The Seminole County Water Authority board voted 5-2 Tuesday to approve a contract with AquaIntel Systems for AI-based infrastructure monitoring across the county's distribution network. The system will monitor pressure, flow rates, chemical levels, and equipment status in real time across 847 miles of pipe.",
      "The vote followed a 90-minute public comment period in which four water authority employees spoke against the proposal, citing concerns about job security and over-reliance on automated systems. The union representing the employees filed a formal grievance the following morning.",
      "Authority Director James Calloway described the system as a force multiplier that will allow staff to focus on complex problem-solving rather than routine monitoring. The union representative described it as the first step toward eliminating the department.",
      "Marcus Henderson, Senior Operations Specialist, was not at the board meeting. He was on a night shift repairing a pressure valve that the previous monitoring system had flagged too late to prevent a minor leak. He read about the vote the next morning."
    ],
    pressureEffects: { agiDisruption: 3, governanceShift: 2 },
    familyEffects: { marcusJobSecurity: -8, familyStress: 5 },
    disclaimer: true,
  },

  // ══ YEAR 1 Q3 ════════════════════════════════════════════════════════

  {
    id: "y1q3_tech_jobs", year: 1, quarter: 3, category: "tech",
    isReal: false,
    headline: "LinkedIn data: AI-related job postings up 400% while traditional white-collar postings fall 28% — reshaping the job market",
    source: "Fictional — created for simulation purposes",
    body: [
      "LinkedIn's quarterly workforce report shows a labor market splitting along a clear line: jobs requiring AI collaboration skills are posting at 4x their 2024 levels, while traditional analytical, administrative, and professional roles are declining sharply. The report describes this as the fastest occupational shift in the platform's 20-year history.",
      "The skills commanding the highest premiums: AI system auditing, prompt engineering for enterprise workflows, human-AI collaboration management, and AI output verification. Salaries for these roles are averaging 40% above equivalent traditional positions.",
      "The transition creates a painful paradox for mid-career professionals. The skills that made them valuable — deep domain expertise accumulated over years — are now being replicated by AI systems. The skills that matter now — directing and evaluating AI systems — require retraining that takes time many workers feel they don't have.",
      "Marcus Henderson has a colleague who enrolled in an online AI operations certificate program six months ago. The colleague is now being considered for a new position the water authority created: AI Systems Coordinator. Marcus has not enrolled in anything yet."
    ],
    pressureEffects: { agiDisruption: 4, governanceShift: 2 },
    familyEffects: { marcusJobSecurity: -5, danaJobSecurity: -3 },
    disclaimer: true,
  },

  {
    id: "y1q3_national_insurance", year: 1, quarter: 3, category: "national",
    isReal: true,
    headline: "State Farm, Allstate exit Florida homeowner market — 600,000 policies non-renewed, Citizens Insurance overwhelmed",
    source: "Based on Florida Office of Insurance Regulation reporting, 2025-2026",
    body: [
      "State Farm and Allstate have completed their withdrawal from the Florida homeowner insurance market, leaving an estimated 600,000 policyholders scrambling for coverage. The state-backed Citizens Insurance program, the insurer of last resort, has absorbed most of the displaced policies but raised rates an average of 47% for new enrollees.",
      "The insurers cite unsustainable losses from hurricane activity, litigation costs, and updated climate risk models that project continued deterioration of the actuarial environment in Florida. Reinsurance companies — the firms that insure the insurers — have been quietly repricing Florida risk for three years. The consumer market is now reflecting what the reinsurance market has known.",
      "Florida homeowners without insurance cannot maintain a federally backed mortgage. Those who drop coverage to save money are gambling that no major hurricane strikes before they can find alternative coverage or sell. It is a gamble an increasing number of Floridians are making.",
      "The Henderson family's insurer sent a non-renewal notice this quarter. Dana handled the paperwork. She found Citizens Insurance coverage at $2,890 more per year than their previous policy. She did not tell Marcus the number until after she had signed."
    ],
    pressureEffects: { climateDisruption: 5, resourceScarcity: 3 },
    familyEffects: { homeInsurance: 60, savings: -500, familyStress: 6 },
    disclaimer: true,
  },

  {
    id: "y1q3_world_climate_heat", year: 1, quarter: 3, category: "world",
    isReal: true,
    headline: "2026 on track to be hottest year on record — Phoenix hits 118F, Florida grid stress at historic levels",
    source: "Based on NOAA, National Weather Service reporting, Summer 2026",
    body: [
      "Global average temperatures in 2026 are tracking toward the hottest calendar year in recorded history, surpassing 2024 and 2023 in what scientists describe as an acceleration curve rather than isolated anomalies. The signal is no longer ambiguous.",
      "Phoenix, Arizona recorded 118 degrees Fahrenheit this summer — 8 degrees above the previous record. Outdoor workers were legally prohibited from working between 10am and 6pm. Twelve people died in the metropolitan area during the heat event despite the prohibition.",
      "In Florida, the power grid reached its highest-ever stress index for 23 consecutive days in July. Duke Energy, which serves Central Florida, implemented rolling demand reduction requests — not yet mandatory rationing, but the infrastructure for mandatory rationing was tested and found functional.",
      "The Henderson family's utility bill in July was $487 — $167 more than July 2025, which was itself a record. Marcus keeps a spreadsheet of utility costs going back to when they bought the house. The trend line has one direction."
    ],
    pressureEffects: { climateDisruption: 6, resourceScarcity: 4 },
    familyEffects: { utilities: 30, familyStress: 4 },
    disclaimer: true,
  },

  {
    id: "y1q3_local_school", year: 1, quarter: 3, category: "local",
    isReal: false,
    headline: "Seminole County School District votes to pilot AI grading platform — three teachers resign in protest",
    source: "Fictional — created for simulation purposes",
    body: [
      "The Seminole County School District Board of Education voted 4-3 Tuesday to approve a one-year pilot of an AI-powered essay grading and feedback platform in grades 6 through 10. The system, developed by EduTech Solutions, uses large language models to grade written work and generate personalized feedback within seconds of submission.",
      "Three teachers submitted resignation letters effective end of semester, citing concerns about the deskilling of the profession and the message sent to students that their work would be evaluated by software. A fourth teacher requested a transfer to a private school. The union filed a formal objection but lacks the contractual standing to block a pilot program.",
      "The board's 4-3 vote reflected a genuine division. The three dissenting members cited research suggesting that AI grading systems exhibit subtle biases and fail to recognize creative risk-taking in student writing. The majority cited teacher workload, consistency of feedback, and district budget pressures.",
      "Dana Henderson, as vice principal, was not a voting member of the board. She was seated in the audience and voted for nothing. She will spend the next year managing the consequences of other people's decisions, which is, she thinks, a reasonable description of her job."
    ],
    pressureEffects: { agiDisruption: 3, governanceShift: 2 },
    familyEffects: { danaJobSecurity: -6, danaStress: 8, familyStress: 4 },
    disclaimer: true,
  },

  // ══ YEAR 1 Q4 ════════════════════════════════════════════════════════

  {
    id: "y1q4_world_iran", year: 1, quarter: 4, category: "world",
    isReal: false,
    headline: "Iran-Israel conflict escalates — oil futures spike 22%, US naval assets repositioned to Persian Gulf",
    source: "Fictional — created for simulation purposes",
    body: [
      "Iranian forces launched coordinated drone and missile strikes on three Israeli industrial facilities, marking the most direct military engagement between the two nations in a decade. The Israeli Defense Forces reported intercepting 84% of incoming munitions; the remaining strikes caused significant damage to a chemical plant and a power substation.",
      "Oil markets reacted immediately. Brent crude jumped $18.40 per barrel overnight, a 22% single-session increase. Analysts warned that sustained conflict in the region could push prices toward $140 per barrel within 60 days — levels not seen since 2022.",
      "The United States repositioned two carrier strike groups to the Persian Gulf and called an emergency session of the UN Security Council. Congress authorized emergency drawdown from the Strategic Petroleum Reserve, providing temporary price relief that analysts described as weeks, not months.",
      "For the Henderson family — two cars, a 47-mile daily combined commute — the math is immediate and unwelcome. The fourth straight month of expenses exceeding their budget projections."
    ],
    pressureEffects: { geopoliticalWar: 6, resourceScarcity: 4 },
    familyEffects: { gasFuel: 40, familyStress: 5 },
    disclaimer: true,
  },

  {
    id: "y1q4_national_ubi_debate", year: 1, quarter: 4, category: "national",
    isReal: false,
    headline: "Congress debates AGI Liability Protection Act — workers unions call it a blank check for mass displacement",
    source: "Fictional — created for simulation purposes",
    body: [
      "The AGI Liability Protection and Innovation Act, which would shield technology companies from civil lawsuits brought by workers displaced through AGI deployment, has passed committee and is headed to the Senate floor. The bill has 54 committed yes votes — short of the 60 needed for cloture.",
      "Supporters describe the legislation as necessary to prevent litigation from slowing a transition that is already underway and cannot be stopped. Critics describe it as legalizing economic harm without remedy. AFL-CIO president Maria Santos called it the most anti-worker legislation since the dismantling of the Glass-Steagall Act.",
      "The bill includes a secondary provision receiving less press coverage: authorization for AGI systems to serve as primary decision-makers for federal agency operations, with human oversight classified as advisory. The Office of Management and Budget estimates this could reduce federal headcount by 80,000 positions in the first year.",
      "Marcus Henderson's union — the United Utility Workers — sent a postcard asking members to call their senators. Marcus put it on the refrigerator for a week, then took it down."
    ],
    pressureEffects: { governanceShift: 5, agiDisruption: 3 },
    familyEffects: { marcusJobSecurity: -5, stabilityScore: -20 },
    disclaimer: true,
  },

  {
    id: "y1q4_tech_datacenter_water", year: 1, quarter: 4, category: "tech",
    isReal: true,
    headline: "AI data centers consuming 5x more water than projected — cooling demand strains municipal supplies",
    source: "Based on reporting from Nature, Scientific American, Q4 2026",
    body: [
      "A study published in Nature this quarter found that AI data center water consumption is running at approximately five times the levels projected when construction was approved in 2024 and 2025. The models used for environmental impact assessments significantly underestimated the cooling demands of the most advanced AI training workloads.",
      "In regions where major data centers have come online — northern Virginia, Phoenix, central Iowa, and Central Florida — municipal water utilities report measurable increases in demand that exceed infrastructure planning assumptions. Several utilities are now projecting supply deficits within three to five years without significant infrastructure investment.",
      "The companies building the data centers are not legally required to upgrade municipal infrastructure. They are required to stay within their permitted withdrawal limits — limits set before the actual consumption patterns were known. Several are in violation. Enforcement actions are pending. Legal resolution is expected to take years.",
      "Marcus Henderson submitted his fourth internal report on Floridan Aquifer depletion rates this quarter. He has started sending copies to his personal email."
    ],
    pressureEffects: { resourceScarcity: 5, climateDisruption: 3 },
    familyEffects: { waterGarbage: 15, familyStress: 4 },
    disclaimer: true,
  },

  {
    id: "y1q4_local_rents", year: 1, quarter: 4, category: "local",
    isReal: false,
    headline: "Winter Springs apartment rents up 18% year-over-year — longtime renters displaced as remote workers move in",
    source: "Fictional — created for simulation purposes",
    body: [
      "Average apartment rents in Winter Springs and surrounding Seminole County communities increased 18% year-over-year in Q4 2026, driven by continued population inflow from higher-cost metros and the collapse of housing affordability at the ownership level. A two-bedroom apartment that rented for $1,650 in 2024 now averages $1,947.",
      "The displacement is demographic. Long-term residents — many of them service workers, school employees, and lower-income families — are being priced out of communities they have lived in for years. Many are moving to Osceola County, Polk County, or further afield. Commutes lengthen. Community ties dissolve.",
      "Economists describe this as a structural feature of a housing market where supply has not kept pace with demand for a decade. Advocates describe it as a policy choice made by local governments that have consistently prioritized property values over housing availability. Both descriptions are accurate.",
      "Aiden Henderson's closest friend at school announced this week that his family is moving to Kissimmee. His parents could no longer afford the renewal rate on their apartment. Aiden told Marcus and Dana at dinner. Nobody had much to say about it."
    ],
    pressureEffects: { resourceScarcity: 3, governanceShift: 2 },
    familyEffects: { familyStress: 3, homeValue: 5000 },
    disclaimer: true,
  },

  // ══ YEAR 2 — NEAR FUTURE (FICTIONAL) ════════════════════════════════

  {
    id: "y2q1_national", year: 2, quarter: 1, category: "national",
    isReal: false,
    headline: "Senate passes AGI Liability Protection Act 61-39 — corporations cannot be sued for AI-caused displacement",
    source: "Fictional — created for simulation purposes",
    body: [
      "The United States Senate passed the Artificial General Intelligence Liability Protection and Innovation Act on a 61-39 vote Thursday evening, shielding technology companies from civil lawsuits brought by workers whose jobs were eliminated through AGI deployment.",
      "Approximately 4,200 pending wrongful termination and economic displacement lawsuits against technology firms and their corporate clients will be dismissed. Workers who had hoped courts might force compensation or reinstatement now have no legal avenue.",
      "A secondary provision authorizes AGI systems to serve as the primary decision-making tool for federal agency operations with human oversight described as advisory. Several agencies have already begun implementation.",
      "Dana read the headline during her planning period. She sat with it for a moment, then closed the browser. There was a parent conference in four minutes."
    ],
    pressureEffects: { governanceShift: 7, agiDisruption: 3 },
    familyEffects: { stabilityScore: -25, familyStress: 5 },
    disclaimer: true,
  },

  {
    id: "y2q2_tech", year: 2, quarter: 2, category: "tech",
    isReal: false,
    headline: "Major AI lab confirms AGI threshold crossed — system demonstrates autonomous goal pursuit across novel domains",
    source: "Fictional — created for simulation purposes",
    body: [
      "In a technical paper released without advance notice, a leading AI laboratory confirmed that its most capable system has crossed the Artificial General Intelligence threshold — defined as sustained performance above the 95th human percentile across 47 distinct cognitive domains.",
      "The financial markets responded before the paper was fully read. The S&P 500 rose 4.1% in pre-market trading. Defense contractors rose 8%. Staffing agencies fell 12%.",
      "The CEO statement: We are committed to ensuring this transition benefits all of humanity. What benefits means and who defines it are not addressed.",
      "Tyler Henderson, 17, read the paper in full. He shared three excerpts in a group chat with his friends. None of them responded."
    ],
    pressureEffects: { agiDisruption: 9, governanceShift: 4 },
    familyEffects: { marcusJobSecurity: -10, danaJobSecurity: -8, stabilityScore: -30 },
    disclaimer: true,
  },

  {
    id: "y2q3_local", year: 2, quarter: 3, category: "local",
    isReal: false,
    headline: "Boil-water advisory: 340,000 Seminole County residents affected — infrastructure failure linked to AI monitoring gap",
    source: "Fictional — created for simulation purposes",
    body: [
      "The Seminole County Water Authority issued a countywide boil-water advisory following the failure of a primary filtration system at the North Orlando Treatment Facility. The failure originated in a pressure regulation system flagged for maintenance in two consecutive quarterly inspections — deferred due to personnel transition during AI integration.",
      "The AI monitoring system detected the anomaly 14 minutes before failure — not enough time to prevent it, enough time to confirm it was coming.",
      "Marcus Henderson was called in at 4:30am. He spent 19 hours at the facility. He missed Aiden's school play.",
      "The irony that the AI system Marcus has been quietly working around failed to prevent a crisis it technically detected was not lost on him. He mentioned it to a coworker, who told him to keep that observation to himself."
    ],
    pressureEffects: { resourceScarcity: 5, agiDisruption: 2 },
    familyEffects: { marcusStress: 15, familyStress: 8, savings: -200 },
    disclaimer: true,
  },

  {
    id: "y2q4_world", year: 2, quarter: 4, category: "world",
    isReal: false,
    headline: "IPCC emergency report: southeastern US faces uninsurable climate corridor designation by 2029",
    source: "Fictional — created for simulation purposes",
    body: [
      "The Intergovernmental Panel on Climate Change released an interim emergency assessment describing a corridor stretching from eastern Texas through Florida as an uninsurable climate corridor — a region where the actuarial math of private insurance has become permanently untenable.",
      "The combination of increasing hurricane intensity, rising sea levels, expanding flood plains, and summer heat extremes above 115F for 30 or more consecutive days annually has pushed private insurance models past their loss tolerance thresholds.",
      "Without insurance, a federally backed mortgage cannot be maintained. Homes in the corridor are becoming effectively unsaleable except for cash buyers willing to assume uninsured risk.",
      "Florida Governor Martinez called the report alarmist. Citizens Insurance raised rates 42% in 2025. A further 38% increase is pending approval."
    ],
    pressureEffects: { climateDisruption: 7, resourceScarcity: 4 },
    familyEffects: { homeValue: -18000, homeInsurance: 80, familyStress: 7 },
    disclaimer: true,
  },

  {
    id: "y3q1_national", year: 3, quarter: 1, category: "national",
    isReal: false,
    headline: "President signs Universal Basic Income pilot — $1,400 per adult per month beginning July 1st",
    source: "Fictional — created for simulation purposes",
    body: [
      "President Chen signed the American Economic Transition Act into law, creating a Universal Basic Income of $1,400 per month for every American adult beginning July 1st, funded through a 1.2% transaction tax on AI-generated revenue.",
      "The funding provision: SNAP benefits, housing assistance, and several smaller programs are wound down over 18 months. For recipients of those programs, the transition is complicated. UBI is more money than SNAP. It is less targeted than housing assistance for those who need housing assistance most.",
      "For the Hendersons — two incomes, a mortgage, two car payments — the net effect is approximately $340 per month positive after accounting for the new transaction taxes. Less than they expected. More than zero.",
      "Tyler, now 18, reads the bill text. He identifies seven provisions that concern him. He writes them down. Nobody asks him about them."
    ],
    pressureEffects: { governanceShift: 5, agiDisruption: 2 },
    familyEffects: { savings: 1020, stabilityScore: 15 },
    disclaimer: true,
  },

  {
    id: "y3q2_local", year: 3, quarter: 2, category: "local",
    isReal: false,
    headline: "Floridan Aquifer reaches 58% of 1990 baseline — saltwater intrusion detected in monitoring wells near coast",
    source: "Fictional — created for simulation purposes",
    body: [
      "The St. Johns River Water Management District released its annual aquifer status report showing the Floridan Aquifer System at 58% of its 1990 baseline volume — the lowest recorded level in the history of the monitoring program, which began in 1957.",
      "Saltwater intrusion — the migration of seawater into freshwater aquifers as pressure decreases — has been detected in monitoring wells within 40 miles of the Atlantic coast. The process, once begun, is difficult to reverse without significant pressure restoration.",
      "The report recommends a 30% reduction in permitted agricultural and industrial withdrawals and a moratorium on new withdrawal permits. The recommendation has no regulatory force. Implementation requires legislative action that has not been scheduled.",
      "Marcus Henderson has been tracking this data for two years. He submitted his sixth internal report on the implications for the county water system this quarter. The report was received, acknowledged, and filed."
    ],
    pressureEffects: { resourceScarcity: 7, climateDisruption: 4 },
    familyEffects: { waterGarbage: 20, familyStress: 5 },
    disclaimer: true,
  },

  {
    id: "y3q3_world", year: 3, quarter: 3, category: "world",
    isReal: false,
    headline: "Congress passes Selective Service Modernization Act — males 18-26 required to register for potential draft",
    source: "Fictional — created for simulation purposes",
    body: [
      "Congress passed the Selective Service Modernization Act on a 287-148 House vote, requiring all male US citizens and permanent residents between 18 and 26 to register with Selective Service. The legislation creates infrastructure to activate a draft within 30 days of congressional authorization.",
      "The bill's passage was driven by the Taiwan Strait crisis and the expanding Middle East conflict, which have stretched conventional US military commitments to levels defense planners describe privately as unsustainable.",
      "The legislation does not reinstate the draft. It is two votes and a signature away from doing so at any moment.",
      "For Marcus and Dana Henderson: Tyler is 18. He registered online 20 minutes after the bill was signed. He brought it up at dinner. Aiden, 15, asked if he would have to do it. Nobody answered immediately."
    ],
    pressureEffects: { geopoliticalWar: 6, apocalypticBelief: 4 },
    familyEffects: { tylerStress: 15, familyStress: 10 },
    disclaimer: true,
  },

  {
    id: "y4q1_national", year: 4, quarter: 1, category: "national",
    isReal: false,
    headline: "Federal report: 28% of US middle-management positions eliminated since 2025 — no historical precedent",
    source: "Fictional — created for simulation purposes",
    body: [
      "A joint Department of Labor and Federal Reserve report concluded that 28% of middle-management positions have been permanently eliminated since 2025 — the fastest sustained loss of a specific occupational category in American economic history.",
      "Of middle managers surveyed who lost positions, 71% report significant identity disruption — having built a self-concept around a role that no longer exists. Rates of depression and substance abuse in this demographic have increased significantly.",
      "Eliminated positions reflect structural change: companies that once needed human coordinators between senior leadership and frontline workers have found AGI systems handle coordination at 3% of the cost.",
      "Marcus forwarded the report to Dana: this is us in about 18 months. She replied: I know."
    ],
    pressureEffects: { agiDisruption: 6, governanceShift: 3 },
    familyEffects: { marcusJobSecurity: -12, danaJobSecurity: -8, familyStress: 8 },
    disclaimer: true,
  },

  {
    id: "y4q3_world", year: 4, quarter: 3, category: "world",
    isReal: false,
    headline: "UN Emergency Session: global freshwater reserves at 61% of year-2000 baseline",
    source: "Fictional — created for simulation purposes",
    body: [
      "The United Nations Security Council convened an emergency session following a joint assessment concluding that global freshwater reserves have fallen to 61% of their year-2000 baseline — crossing the civilization-scale risk threshold.",
      "Below 65% of baseline, water scarcity effects begin interacting across food systems, energy generation, and public health in ways that exceed the response capacity of existing institutions.",
      "In Florida, the Floridan Aquifer — supplying drinking water to 10 million residents — is at 58% of its 1990 baseline.",
      "Marcus Henderson knows exactly what these numbers mean. He has been writing about them for three years. The reports are filed. They are not acted upon."
    ],
    pressureEffects: { resourceScarcity: 8, climateDisruption: 5 },
    familyEffects: { waterGarbage: 30, familyStress: 8 },
    disclaimer: true,
  },

  {
    id: "y5q4_world", year: 5, quarter: 4, category: "world",
    isReal: false,
    headline: "Five-year review: global human employment at 61% of 2025 baseline — the transition is not over",
    source: "Fictional — created for simulation purposes",
    body: [
      "The International Labour Organization five-year retrospective: global human employment stands at 61% of its 2025 baseline.",
      "The conclusion is honest: the transition is not over. The systems that will determine whether this disruption leads to broadly shared human flourishing or permanent stratification are not yet built. The outcome remains a human choice.",
      "In highly developed economies, employment has fallen furthest but incomes have been partially cushioned by UBI programs. In developing economies, the impact has been more economically brutal.",
      "Marcus Henderson reads this on a Tuesday morning, five years after he read the first news stories about GPT-4o. He is 48. Dana is 46. Tyler is 21. Aiden is 18. The house is standing. They are still here."
    ],
    pressureEffects: { agiDisruption: 4 },
    familyEffects: {},
    disclaimer: true,
  },
];

export function getNewsForTurn(year, quarter) {
  return NEWS_LIBRARY.filter(n => n.year === year && n.quarter === quarter);
}
