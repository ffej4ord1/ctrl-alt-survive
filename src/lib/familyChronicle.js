// ── FAMILY CHRONICLE ──────────────────────────────────────────────────────
// The Five Year Journey feed — auto-generated grounded entries each quarter
// These are specific to the Henderson family in Winter Springs, FL

export const FAMILY_LOCATION = {
  city:       'Winter Springs',
  state:      'Florida',
  county:     'Seminole County',
  zip:        '32708',
  street:     'Creekside Circle',
  marcusWork: 'North Orlando Water Treatment Facility, Red Bug Lake Rd',
  danaWork:   'Tuskawilla Middle School, Tuskawilla Rd',
  tylerSchool:'Winter Springs High School',
  aidenSchool:'Tuskawilla Middle School',
  gasStation: 'Sunoco on SR-434',
  grocery:    'Publix on Tuskawilla Rd',
  utility:    'Duke Energy',
  water:      'Seminole County Water Authority',
};

// Generate chronicle entries for a given quarter
// Returns array of { type, text } objects
export function generateChronicleEntries(state, prevState, parsed) {
  const entries = [];
  const year  = state.year  || 1;
  const qtr   = state.quarter || 1;
  const loc   = FAMILY_LOCATION;

  // ── COST OF LIVING SNAPSHOTS ─────────────────────────────────────────
  // Gas price — derived from resource scarcity and geopolitical pressure
  const gasBase  = 3.10;
  const gasMult  = 1 + ((state.resourceScarcity||28) * 0.008) + ((state.geopoliticalWar||22) * 0.004);
  const gasPrice = (gasBase * gasMult).toFixed(2);

  if (qtr === 1 || (state.resourceScarcity||0) > (prevState?.resourceScarcity||0) + 8) {
    entries.push({
      type: 'cost',
      text: `Gas at the ${loc.gasStation}: $${gasPrice}/gal${prevState ? ` — was $${(gasBase * (1 + ((prevState.resourceScarcity||28)*0.008) + ((prevState.geopoliticalWar||22)*0.004))).toFixed(2)} last quarter` : ''}`,
    });
  }

  // Grocery cost snapshot
  const groceries = state.groceries || 1200;
  const prevGroceries = prevState?.groceries || 1200;
  if (groceries !== prevGroceries) {
    const diff = groceries - prevGroceries;
    entries.push({
      type: 'cost',
      text: `${loc.grocery} monthly bill: $${groceries.toLocaleString()} — ${diff > 0 ? `up $${diff} from last quarter` : `down $${Math.abs(diff)}`}`,
    });
  } else if (qtr === 1) {
    entries.push({
      type: 'cost',
      text: `Monthly grocery bill at ${loc.grocery}: $${groceries.toLocaleString()}`,
    });
  }

  // Utility cost snapshot
  const utilities = Math.round((state.utilities||320) + (state.utilityOffset||0));
  const prevUtil  = Math.round((prevState?.utilities||320) + (prevState?.utilityOffset||0));
  if (utilities !== prevUtil && Math.abs(utilities - prevUtil) >= 20) {
    entries.push({
      type: 'cost',
      text: `${loc.utility} bill: $${utilities}/mo — ${utilities > prevUtil ? `up $${utilities-prevUtil} from last quarter` : `down $${prevUtil-utilities}`}`,
    });
  }

  // Water bill
  const waterBill = state.waterGarbage || 85;
  if (qtr === 1 || waterBill > (prevState?.waterGarbage||85)) {
    const raised = waterBill > (prevState?.waterGarbage||85);
    entries.push({
      type: raised ? 'alert' : 'cost',
      text: raised
        ? `${loc.water} raised rates — water and garbage now $${waterBill}/mo (was $${prevState?.waterGarbage||85}/mo)`
        : `Water and garbage: $${waterBill}/mo (${loc.water})`,
    });
  }

  // ── JOB TENSION ───────────────────────────────────────────────────────
  const marcusJob = Math.round(state.marcusJobSecurity || 95);
  const danaJob   = Math.round(state.danaJobSecurity   || 90);
  const prevMarcus= Math.round(prevState?.marcusJobSecurity || 95);
  const prevDana  = Math.round(prevState?.danaJobSecurity   || 90);

  if (marcusJob < prevMarcus - 5) {
    const drop = prevMarcus - marcusJob;
    entries.push({
      type: 'tension',
      text: `Marcus's job security at ${loc.marcusWork} dropped ${drop} points this quarter. ${
        marcusJob < 60 ? 'He is applying for certifications quietly.' :
        marcusJob < 75 ? 'He has been attending every optional training session.' :
        'He mentioned a restructuring meeting that nobody is talking about openly.'
      }`,
    });
  }

  if (danaJob < prevDana - 5) {
    const drop = prevDana - danaJob;
    entries.push({
      type: 'tension',
      text: `Dana's position at ${loc.danaWork} under more pressure — down ${drop} points. ${
        danaJob < 60 ? 'She updated her resume for the first time in seven years.' :
        danaJob < 75 ? 'The new AI grading system is being evaluated for expansion.' :
        'The district is restructuring. She does not yet know what that means for her role.'
      }`,
    });
  }

  // ── FAMILY NOTES FROM NARRATOR ────────────────────────────────────────
  if (parsed?.family_note) {
    entries.push({ type: 'family', text: parsed.family_note });
  }

  // ── STRESS SIGNALS ────────────────────────────────────────────────────
  const stress = state.familyStress || 22;
  if (stress > 70 && (prevState?.familyStress||22) < 70) {
    entries.push({
      type: 'alert',
      text: 'Family stress crossed a difficult threshold this quarter. The tension is affecting everyone differently.',
    });
  }

  // ── FAMILY AGING ──────────────────────────────────────────────────────
  if (qtr === 1 && year > 1) {
    const tylerAge  = state.tylerAge  || 16;
    const aidenAge  = state.aidenAge  || 13;
    const marcusAge = state.marcusAge || 46;
    const danaAge   = state.danaAge   || 44;
    entries.push({
      type: 'family',
      text: `New year: Marcus is ${marcusAge}, Dana is ${danaAge}. Tyler is now ${tylerAge}${
        tylerAge >= 18 ? ' — an adult' :
        tylerAge === 17 ? ' — a junior thinking about college' : ''
      }. Aiden is ${aidenAge}.`,
    });
    // Late career flag
    if (marcusAge >= 50) {
      entries.push({
        type: 'alert',
        text: `Marcus turned ${marcusAge} this year. At 50 in an AGI-disrupted economy, career transitions are harder and more expensive than they were five years ago.`,
      });
    }
  }

  // ── SAVINGS HEALTH ────────────────────────────────────────────────────
  const savings = state.savings || 0;
  if (savings < 3000 && (prevState?.savings||18400) >= 3000) {
    entries.push({
      type: 'alert',
      text: `Savings dropped below $3,000 — the family has less than one month of expenses in reserve.`,
    });
  } else if (savings > 40000 && (prevState?.savings||0) < 40000) {
    entries.push({
      type: 'milestone',
      text: `Savings crossed $40,000 — the first time the family has had this much in reserve.`,
    });
  }

  // ── HOME VALUE SIGNAL ─────────────────────────────────────────────────
  const homeVal  = state.homeValue      || 285000;
  const prevHome = prevState?.homeValue || 285000;
  if (Math.abs(homeVal - prevHome) >= 10000) {
    const diff = homeVal - prevHome;
    entries.push({
      type: diff > 0 ? 'milestone' : 'alert',
      text: `Home value on Creekside Circle: $${homeVal.toLocaleString()} (${diff > 0 ? '+' : ''}$${diff.toLocaleString()} this quarter)`,
    });
  } else if (qtr === 1 && year === 1) {
    entries.push({
      type: 'cost',
      text: `Home on ${loc.street}, ${loc.city}: valued at $${homeVal.toLocaleString()}, $${Math.round(state.mortgageBalance||187000).toLocaleString()} remaining on mortgage`,
    });
  }

  return entries.slice(0, 5); // max 5 entries per quarter
}

export const ENTRY_STYLES = {
  cost:      { color: 'var(--text2)',  icon: '$',  label: 'Cost update' },
  alert:     { color: 'var(--red2)',   icon: '!',  label: 'Alert' },
  tension:   { color: 'var(--amber)',  icon: '▲',  label: 'Tension' },
  family:    { color: 'var(--text3)',  icon: '◎',  label: 'Family' },
  milestone: { color: 'var(--green2)', icon: '◆',  label: 'Milestone' },
};
