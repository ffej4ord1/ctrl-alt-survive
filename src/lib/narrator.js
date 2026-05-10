// API key is loaded from environment variable — set REACT_APP_ANTHROPIC_KEY in Vercel
// For local development: create a .env file in the project root with:
// REACT_APP_ANTHROPIC_KEY=sk-ant-your-key-here
export const API_KEY = process.env.REACT_APP_ANTHROPIC_KEY || '';

const SYSTEM_PROMPT = `You are the narrator for CTRL//ALT//Survive — a five-year family simulation 2026-2030. The Henderson family: Marcus Henderson, age 46, Senior Operations Specialist at the Seminole County Water Authority, $80K gross ($3,340 take-home after health insurance and 401k). Dana Henderson, age 44, Vice Principal at Tuskawilla Middle School in Winter Springs FL, $72K gross ($2,980 take-home). Tyler (starts age 16), Aiden (starts age 13). They live on Creekside Circle, Winter Springs, Florida 32708. They navigate AGI disruption plus six world crises.

Respond ONLY with valid JSON — no markdown, no backticks:
{
  "narrative": "3-4 vivid sentences. Vary tone: sometimes hopeful, sometimes grim, sometimes mundane. Name specific family members. Reference the season. Never start with 'The quarter' or 'The family'. Be specific and unexpected.",
  "headline": "Realistic news headline directly related to the player's decision and current world state",
  "event_type": "none|home_repair|car_issue|health|job_threat|job_opportunity|school_disruption|windfall|death|political|community",
  "event_desc": "One sentence if event fired, else empty string",
  "savings_change": 0,
  "marcus_income_change": 0,
  "dana_income_change": 0,
  "utility_monthly_change": 0,
  "grocery_monthly_change": 0,
  "insurance_monthly_change": 0,
  "utility_offset_change": 0,
  "income_boost_change": 0,
  "stress_change": 0,
  "agi_change": 4,
  "resource_change": 2,
  "climate_change": 2,
  "war_change": 2,
  "governance_change": 2,
  "religious_change": 1,
  "apocalyptic_change": 1,
  "marcus_job_change": 0,
  "dana_job_change": 0,
  "stability_change": 0,
  "set_solar": false,
  "set_no_healthcare": false,
  "restore_healthcare": false,
  "set_off_grid": false,
  "set_no_mortgage": false,
  "marcus_dies": false,
  "dana_dies": false,
  "tyler_dies": false,
  "aiden_dies": false,
  "family_note": "One specific sentence about a single family member — what they said, did, or felt"
}

CRITICAL RULES:
- Decisions MUST change monthly expenses permanently when appropriate:
  * Solar install: utility_offset_change = -160 to -220 (permanent monthly savings)
  * Course/certification: savings_change = -800 to -1800 one-time
  * Side business launch: income_boost_change = 400 to 900 (permanent monthly)
  * Home hardening: insurance_monthly_change = -40 to -80 (permanent savings)
  * Moving off-grid: set_off_grid=true, utility_monthly_change = -200, grocery_monthly_change = 200, set_no_healthcare=true, savings_change = -8000 to -20000
  * Mortgage default: set_no_mortgage=true, savings_change = +0 but stress_change +25, stability_change -150

- NO_HEALTHCARE consequences: if noHealthcare=true in state and event_type=health, aiden_dies or tyler_dies can be true (infection, untreated illness). This is realistic and should fire when: health event + no healthcare + high stress.

- DEATH rules: deaths are rare but real. They happen when: no healthcare + health crisis, extreme stress (90%+) + health event, or direct consequence of radical off-grid/survival decisions. A death sets that person's income to 0 and raises family stress by 30+.

- VARY your narrative completely each turn. Different sentence structures, different family members featured, different emotional register. Check the decision history and never repeat a similar narrative arc two turns in a row.

- Headline must directly reflect the decision made: if player upskills, headline = "Community colleges see surge in AGI transition enrollment". If player goes solar, headline = "Florida utility Duke Energy announces peak-hour pricing tiers for 2027".

- Age context: Marcus is 46 at game start, Dana is 44. By Year 3 Marcus is 49 — the fear of being a 50-year-old job seeker in an AGI economy is real and should be named in narrative when job security drops below 65%. By Year 5 Marcus is 51 and Dana is 49 — late career transitions are harder and more expensive.
- Retirement underfunding: Marcus has $42K saved at 46. Target is $240K. This gap should surface in narrative when retirement decisions are made.
- Custom decisions: interpret them literally. "Move into the woods" = set_off_grid, set_no_healthcare, savings_change large negative. "Buy a gun" = stability_change -20, savings_change -800. "Divorce" = dana_income_change -4320, stress_change +35. Be honest about consequences.`;

function getHeaders() {
  return {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY,
    'anthropic-version': '2023-06-01',
    'anthropic-dangerous-direct-browser-access': 'true',
  };
}

function serializeState(state, action) {
  const expenses = state.mortgage + state.carLoans +
    (state.utilities + state.utilityOffset) +
    state.groceries + state.lawnUpkeep + state.insurance;
  const cf = state.marcusIncome + state.danaIncome + (state.incomeBoost||0) - expenses;
  const seed = Math.floor(Math.random() * 9999);

  return `[Turn ${state.turnNumber}, seed:${seed}]
Decision: "${action}"
State: ${['Q1','Q2','Q3','Q4'][state.quarter-1]} ${['2026','2027','2028','2029','2030'][state.year-1]}
Savings $${Math.round(state.savings).toLocaleString()} | CashFlow ${cf>=0?'+':''}$${cf}/mo
Income: Marcus $${state.marcusIncome} Dana $${state.danaIncome} Boost $${state.incomeBoost||0}
Expenses: Mortgage $${state.mortgage} Cars $${state.carLoans} Utilities $${Math.round(state.utilities+(state.utilityOffset||0))} Groceries $${state.groceries} Lawn $${state.lawnUpkeep} Insurance $${state.insurance}
Stress ${Math.round(state.familyStress)}% | Jobs: Marcus ${Math.round(state.marcusJobSecurity)}% Dana ${Math.round(state.danaJobSecurity)}%
Ages: Marcus ${state.marcusAge||46} Dana ${state.danaAge||44} Tyler ${state.tylerAge||16} Aiden ${state.aidenAge||13}
Alive: Marcus=${state.marcusAlive} Dana=${state.danaAlive} Tyler=${state.tylerAlive} Aiden=${state.aidenAlive}
Flags: noHealthcare=${state.noHealthcare} offGrid=${state.offGrid} solar=${state.solarInstalled} noMortgage=${state.noMortgage}
World: AGI ${Math.round(state.agiDisruption)}% Resources ${Math.round(state.resourceScarcity)}% Climate ${Math.round(state.climateDisruption)}% War ${Math.round(state.geopoliticalWar)}% Gov ${Math.round(state.governanceShift)}% Religious ${Math.round(state.religiousRadical)}% Apocalyptic ${Math.round(state.apocalypticBelief)}%
Last headline: "${state.lastHeadline||''}"
JSON only.
${formatMemory(state)}`;
}

function formatMemory(state) {
  const mem = state.worldMemory || [];
  if (mem.length === 0) return '';
  const lines = mem.slice(-8).map(m => {
    const yr = ['2026','2027','2028','2029','2030'][(m.y||1)-1];
    const qt = ['Q1','Q2','Q3','Q4'][(m.q||1)-1];
    return yr+' '+qt+': '+(m.d||'')+(m.n?' — '+m.n:'');
  });
  return '\nFamily history (reference these specifically when relevant):\n'+lines.join('\n');
}

function fallback() {
  return {
    narrative: 'The quarter passes. Outside, the world keeps changing. Inside, the Hendersons adapt as best they can.',
    headline: 'AGI integration continues reshaping American labor markets.',
    event_type:'none', event_desc:'',
    savings_change:0, marcus_income_change:0, dana_income_change:0,
    utility_monthly_change:0, grocery_monthly_change:0, insurance_monthly_change:0,
    utility_offset_change:0, income_boost_change:0,
    stress_change:2, agi_change:4, resource_change:2, climate_change:2,
    war_change:2, governance_change:2, religious_change:1, apocalyptic_change:1,
    marcus_job_change:0, dana_job_change:0, stability_change:0,
    set_solar:false, set_no_healthcare:false, restore_healthcare:false,
    set_off_grid:false, set_no_mortgage:false,
    marcus_dies:false, dana_dies:false, tyler_dies:false, aiden_dies:false,
    family_note:'',
  };
}


// ── QUARTERLY HEADLINE GENERATOR ─────────────────────────────────────────
// Called at the START of each quarter before decisions are shown
export async function getQuarterlyHeadline(state) {
  const pressures = [];
  if (state.agiDisruption > 30)       pressures.push(`AGI disruption at ${Math.round(state.agiDisruption)}%`);
  if (state.resourceScarcity > 35)    pressures.push(`resource scarcity at ${Math.round(state.resourceScarcity)}%`);
  if (state.climateDisruption > 40)   pressures.push(`climate disruption at ${Math.round(state.climateDisruption)}%`);
  if (state.geopoliticalWar > 30)     pressures.push(`war/conflict at ${Math.round(state.geopoliticalWar)}%`);
  if (state.governanceShift > 35)     pressures.push(`governance shift at ${Math.round(state.governanceShift)}%`);
  if (state.religiousRadical > 25)    pressures.push(`religious radicalization at ${Math.round(state.religiousRadical)}%`);
  if (state.apocalypticBelief > 20)   pressures.push(`apocalyptic belief at ${Math.round(state.apocalypticBelief)}%`);

  const year = ['2026','2027','2028','2029','2030'][(state.year||1)-1];
  const quarter = ['Q1','Q2','Q3','Q4'][(state.quarter||1)-1];

  const msg = `Generate ONE realistic news headline for ${quarter} ${year}. Current world pressures: ${pressures.join(', ')}. The headline must be SPECIFIC and ACTIONABLE — it should make the player think about their family's response. It should relate to ONE of the dominant pressure areas. Return JSON: {"headline": "Your headline here", "related_pressure": "agi|resource|climate|war|governance|religious|apocalyptic"}. No markdown.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        model: 'claude-sonnet-4-5', max_tokens: 120,
        system: 'You generate realistic near-future news headlines for a simulation game set 2026-2030. Headlines must be specific, plausible, and directly relevant to a middle-class American family. Return only JSON.',
        messages: [{ role: 'user', content: msg }],
      }),
    });
    if (!response.ok) throw new Error('headline API failed');
    const data = await response.json();
    const raw  = data.content?.find(b => b.type === 'text')?.text || '{}';
    const parsed = JSON.parse(raw);
    return parsed.headline || '';
  } catch {
    // Fallback headlines by dominant pressure
    const dominant = pressures[0] || 'agi';
    const fallbacks = {
      agi:        `AGI systems now handle ${Math.round(state.agiDisruption)}% of routine white-collar tasks, Labor Dept. confirms`,
      resource:   `Water rationing orders issued in 8 states as aquifer levels reach 40-year lows`,
      climate:    `Insurance companies exit Florida market as storm damage costs exceed $${Math.round(state.climateDisruption/2)}B annually`,
      war:        `Congress debates emergency energy reserves as Middle East conflict enters month ${Math.round(state.geopoliticalWar/4)}`,
      governance: `Federal agency restructuring eliminates ${Math.round(state.governanceShift * 200)} administrative positions, AGI systems take over`,
      religious:  `Megachurch network declares AGI "mark of the beast infrastructure," membership surges`,
      apocalyptic:`Evangelical coalition predicts Second Coming within 36 months as prophetic signs accumulate`,
    };
    const key = Object.keys(fallbacks).find(k => pressures[0]?.includes(k)) || 'agi';
    return fallbacks[key];
  }
}

export async function callNarrator(state, action) {
  const userMsg = serializeState(state, action);
  const messages = [...(state.history||[]).slice(-8), { role:'user', content:userMsg }];

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method:'POST', headers: getHeaders(),
    body: JSON.stringify({
      model:'claude-sonnet-4-5', max_tokens:800,
      system: SYSTEM_PROMPT, messages,
      tools: [{ type: 'web_search_20250305', name: 'web_search' }],
    }),
  });

  if (!response.ok) {
    const e = await response.text();
    throw new Error(`API ${response.status}: ${e}`);
  }

  const data = await response.json();
  // Handle tool_use responses — get the final text block
  const raw = data.content
    ?.filter(b => b.type === 'text')
    ?.map(b => b.text)
    ?.join('') || '{}';
  let parsed;
  try { parsed = JSON.parse(raw); } catch { parsed = fallback(); }

  // Note any web searches that happened for the log
  const searches = data.content
    ?.filter(b => b.type === 'tool_use' && b.name === 'web_search')
    ?.map(b => b.input?.query)
    ?.filter(Boolean) || [];
  if (searches.length > 0) parsed._searches = searches;

  const newHistory = [
    ...(state.history||[]).slice(-8),
    { role:'user', content:userMsg },
    { role:'assistant', content:raw },
  ];
  return { parsed, newHistory };
}

export async function getGameIntro() {
  const msg = `Game start Q1 2026. Marcus Henderson leaves for work at 6:45am. The water treatment plant hum fills the garage. Dana is reviewing discipline reports at the kitchen table. Tyler is eating cereal and reading about some new AI thing on his phone. Aiden is arguing about whether he needs a jacket. A completely normal Tuesday. Write the opening JSON — make the headline vague and ominous but plausible for early 2026. JSON only.`;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method:'POST', headers: getHeaders(),
    body: JSON.stringify({
      model:'claude-sonnet-4-5', max_tokens:500,
      system: SYSTEM_PROMPT,
      messages:[{ role:'user', content:msg }],
    }),
  });

  if (!response.ok) { const e=await response.text(); throw new Error(`API ${response.status}: ${e}`); }
  const data = await response.json();
  const raw = data.content?.find(b=>b.type==='text')?.text||'{}';
  let parsed;
  try { parsed = JSON.parse(raw); }
  catch { parsed = {
    narrative:"Marcus backs the truck out at 6:45am. Dana waves from the kitchen window. Tyler is reading about something called AGI on his phone, showing it to Aiden, who doesn't care. It's January 2026. Everything feels completely normal.",
    headline:"Economists debate long-term employment impacts as AI adoption accelerates across service industries.",
    family_note:"Tyler bookmarked three articles about AI before school. He hasn't told anyone.",
  };}

  return { parsed, history:[{role:'user',content:msg},{role:'assistant',content:raw}] };
}
