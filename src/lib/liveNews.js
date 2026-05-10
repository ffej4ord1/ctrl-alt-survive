// ── LIVE NEWS SYSTEM ──────────────────────────────────────────────────────
// Calls Claude API with web_search tool to pull real current events
// Generates a quarterly "living newspaper" blending real + fictional

const LIVE_NEWS_SYSTEM = `You are the news director for CTRL//ALT//Survive, a family simulation game set 2026-2030 in Winter Springs, Florida.

Your job each quarter is to generate a "Living Newspaper" — a blend of real current events and fictional near-future projections that directly affect the Henderson family (Marcus age 46, water authority; Dana age 44, school principal; Tyler age 17-21; Aiden age 14-18).

Search the web for REAL current news about:
1. AI/AGI adoption and job displacement (actual companies, actual numbers)
2. Florida-specific: insurance, housing, water, utilities, climate
3. Geopolitical conflicts affecting oil/energy prices
4. Government statements about AI, economy, employment
5. Religious or political leaders making outrageous claims about AI or societal collapse
6. Data center construction and environmental impact

Then generate a JSON response with this structure:
{
  "realStory": {
    "headline": "Real headline from actual current news",
    "source": "Actual publication name and approximate date",
    "summary": "2-3 sentence factual summary",
    "familyImpact": "One sentence on how this specifically affects the Henderson family",
    "pressureEffect": { "meter": "agiDisruption|resourceScarcity|climateDisruption|geopoliticalWar|governanceShift|religiousRadical|apocalypticBelief", "amount": 1-8 },
    "familyEffect": { "field": "savings|gasFuel|groceries|utilities|familyStress|marcusJobSecurity|danaJobSecurity", "amount": number }
  },
  "outrageousClaim": {
    "speaker": "Actual person's name and title",
    "claim": "Their actual or paraphrased claim (attributed accurately)",
    "reality": "What the game's actual conditions show",
    "credibilityGap": "One sentence on the gap between claim and reality",
    "pressureEffect": { "meter": "governanceShift|apocalypticBelief|religiousRadical", "amount": 2-6 }
  },
  "winterSpringsFiction": {
    "headline": "Fictional local headline plausible for this time period",
    "body": "2-3 sentences of local fictional news directly relevant to the Henderson family's neighborhood, schools, or workplace",
    "familyImpact": "One sentence specific to Marcus or Dana"
  },
  "forwardProjection": {
    "headline": "Fictional near-future headline (3-6 months from now) extrapolated from real current trends",
    "body": "2 sentences projecting where current real trends lead",
    "pressureEffect": { "meter": "string", "amount": number }
  }
}

Return ONLY valid JSON. No markdown, no backticks.`;

export async function getLiveNewspaper(state, apiKey) {
  const year  = ['2026','2027','2028','2029','2030'][(state.year||1)-1];
  const qtr   = ['Q1','Q2','Q3','Q4'][(state.quarter||1)-1];
  
  const prompt = `Generate the living newspaper for ${qtr} ${year}.
Current game state: AGI disruption ${Math.round(state.agiDisruption||12)}%, 
resource scarcity ${Math.round(state.resourceScarcity||28)}%, 
climate ${Math.round(state.climateDisruption||35)}%, 
war ${Math.round(state.geopoliticalWar||22)}%, 
governance ${Math.round(state.governanceShift||30)}%, 
religious radical ${Math.round(state.religiousRadical||18)}%,
family savings $${Math.round(state.savings||18400).toLocaleString()},
Marcus job security ${Math.round(state.marcusJobSecurity||95)}%,
Dana job security ${Math.round(state.danaJobSecurity||90)}%.
Search for real current news first, then generate the newspaper.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5',
        max_tokens: 1200,
        system: LIVE_NEWS_SYSTEM,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        messages: [{ role: 'user', content: prompt }],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      throw new Error(`API ${response.status}: ${err}`);
    }

    const data = await response.json();
    
    // Extract the final text response (after tool use)
    const textBlock = data.content
      ?.filter(b => b.type === 'text')
      ?.map(b => b.text)
      ?.join('') || '{}';

    // Clean and parse
    const clean = textBlock.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    return { success: true, data: parsed };

  } catch(e) {
    console.error('Live newspaper error:', e);
    return { success: false, error: e.message, data: getFallbackNewspaper(state) };
  }
}

// Fallback when API or search fails
function getFallbackNewspaper(state) {
  const agi  = state.agiDisruption   || 12;
  const war  = state.geopoliticalWar  || 22;
  const res  = state.resourceScarcity || 28;
  const year = ['2026','2027','2028','2029','2030'][(state.year||1)-1];

  return {
    realStory: {
      headline: agi > 40
        ? 'Major US employers report 25% reduction in white-collar headcount year-over-year'
        : 'AI adoption accelerating across Fortune 500 — productivity gains cited, job impacts disputed',
      source: 'Based on current reporting — search unavailable this quarter',
      summary: 'AGI-driven workforce changes continue reshaping the American economy. Economists disagree on whether displacement is temporary or structural. Workers in affected sectors are not waiting for the answer.',
      familyImpact: `With AGI disruption at ${Math.round(agi)}%, Marcus and Dana are watching their professional categories change faster than retraining programs can respond.`,
      pressureEffect: { meter: 'agiDisruption', amount: 2 },
      familyEffect: { field: 'familyStress', amount: 3 },
    },
    outrageousClaim: {
      speaker: 'Technology industry spokesperson',
      claim: 'AGI systems create opportunity — workers who adapt will thrive in the new economy',
      reality: `AGI disruption currently at ${Math.round(agi)}%. White-collar employment declining for third consecutive quarter.`,
      credibilityGap: 'The opportunity being described exists primarily for those who own the systems, not those replaced by them.',
      pressureEffect: { meter: 'governanceShift', amount: 3 },
    },
    winterSpringsFiction: {
      headline: 'Seminole County approves third data center — water authority raises concerns in dissenting letter',
      body: `The county commission approved a 240-acre data center campus on Red Bug Lake Road, 0.8 miles from the North Orlando Treatment Facility where Marcus Henderson works. The facility will draw an estimated 4.2 million gallons per day from the Floridan Aquifer. The water authority submitted a formal objection that was acknowledged and tabled.`,
      familyImpact: 'Marcus submitted the technical analysis supporting the objection. His name is on it. His supervisor has not mentioned it.',
    },
    forwardProjection: {
      headline: war > 35
        ? `Middle East conflict enters month ${Math.round(war/4)} — analysts warn $8 gasoline possible by summer`
        : `Federal Reserve projects 18 months before AI-displaced workers find equivalent employment`,
      body: 'Current trends extrapolated forward suggest continued pressure on household budgets across the Central Florida metro area. Families with variable income and high fixed costs face the greatest exposure.',
      pressureEffect: { meter: 'resourceScarcity', amount: 3 },
    },
  };
}

// Apply live newspaper effects to game state
export function applyNewspaperEffects(state, newspaper) {
  if (!newspaper) return state;
  let next = { ...state };
  
  const applyPressure = (effect) => {
    if (!effect?.meter || !effect?.amount) return;
    const m = effect.meter;
    next[m] = Math.min(100, (next[m]||0) + effect.amount);
  };
  
  const applyFamily = (effect) => {
    if (!effect?.field || effect?.amount === undefined) return;
    const f = effect.field;
    const costFields = ['gasFuel','groceries','utilities','familyStress','waterGarbage'];
    next[f] = costFields.includes(f)
      ? Math.max(0, (next[f]||0) + effect.amount)
      : Math.min(100, Math.max(0, (next[f]||0) + effect.amount));
  };

  if (newspaper.realStory?.pressureEffect)     applyPressure(newspaper.realStory.pressureEffect);
  if (newspaper.realStory?.familyEffect)       applyFamily(newspaper.realStory.familyEffect);
  if (newspaper.outrageousClaim?.pressureEffect) applyPressure(newspaper.outrageousClaim.pressureEffect);
  if (newspaper.forwardProjection?.pressureEffect) applyPressure(newspaper.forwardProjection.pressureEffect);

  return next;
}
