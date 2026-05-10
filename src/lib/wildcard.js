// ── WILDCARD ROLL SYSTEM ──────────────────────────────────────────────────
// One roll per quarter. Results range from catastrophic (1) to windfall (6).
// Rolls 3-4 present a fork choice instead of an automatic outcome.

export const WILDCARD_OUTCOMES = {
  // ── BAD OUTCOMES (roll 1-2) ──────────────────────────────────────────
  bad: [
    {
      id: 'pipe_burst',
      headline: 'Pipe burst floods the basement',
      desc: 'A water main inside the wall fails overnight. The basement carpet is destroyed. Drywall needs replacing.',
      savingsChange: -3200, stressChange: 12, houseStress: 15,
      flavor: 'Marcus spent the weekend with a shop vac and a bad back.',
    },
    {
      id: 'car_accident',
      headline: 'Fender bender on I-4',
      desc: 'Dana gets rear-ended on I-4. No injuries, but the car needs $1,800 in repairs and the insurance deductible is $1,000.',
      savingsChange: -1000, stressChange: 8,
      flavor: 'She sat in the breakdown lane for 45 minutes waiting for the tow truck.',
    },
    {
      id: 'job_review',
      headline: 'Marcus gets a concerning performance review',
      desc: 'Marcus\'s supervisor flags him for "resistance to workflow modernization." The review goes in his file. First warning.',
      marcusJobChange: -12, stressChange: 14,
      flavor: '"Workflow modernization" means the AGI system he has been quietly working around.',
    },
    {
      id: 'appliance_fail',
      headline: 'HVAC unit fails mid-July',
      desc: 'The air conditioning unit dies during a heat advisory. Repair or replace — both are expensive.',
      savingsChange: -2800, stressChange: 10, houseStress: 20,
      flavor: 'Three days of 94-degree indoor temperatures. Aiden slept at a friend\'s house.',
    },
    {
      id: 'medical_bill',
      headline: 'Unexpected medical bill arrives',
      desc: 'A bill for a procedure from six months ago arrives — the insurance company reclassified it as out-of-network.',
      savingsChange: -1600, stressChange: 9,
      flavor: 'Dana spent three hours on hold. They are "reviewing the case."',
    },
    {
      id: 'identity_theft',
      headline: 'Someone opened a credit card in Marcus\'s name',
      desc: 'A fraudulent account with $3,400 in charges. Resolving it takes months and temporarily hurts the credit score.',
      savingsChange: -400, stabilityChange: -40, stressChange: 16,
      flavor: 'The call center is in another country. The fraud is, ironically, AGI-assisted.',
    },
    {
      id: 'school_incident',
      headline: 'Aiden suspended for three days',
      desc: 'Aiden gets into a fight at school. Dana has to leave work early twice. Her professional standing takes a small hit.',
      danaJobChange: -5, stressChange: 11,
      flavor: 'He says the other kid started it. He is probably right.',
    },
    {
      id: 'fuel_spike',
      headline: 'Gas prices spike 28% overnight on Gulf tensions',
      desc: 'Fuel costs jump sharply. Two-car family budgets take an immediate hit.',
      gasFuelChange: 90, stressChange: 6,
      flavor: 'Marcus filled up the truck anyway. What choice did he have.',
    },
  ],

  // ── GOOD OUTCOMES (roll 5-6) ─────────────────────────────────────────
  good: [
    {
      id: 'overtime_bonus',
      headline: 'Marcus gets unexpected overtime approval',
      desc: 'The water authority approves emergency overtime for infrastructure upgrades. Three weekends of extra pay.',
      savingsChange: 2200, stressChange: -4,
      flavor: 'The money is real. The weekend hours are also real.',
    },
    {
      id: 'tax_refund',
      headline: 'Larger than expected tax refund',
      desc: 'The accountant finds a deduction neither Marcus nor Dana knew existed. A meaningful refund arrives.',
      savingsChange: 3100, stressChange: -5,
      flavor: 'They argued for two minutes about what to do with it, then both said "savings" at the same time.',
    },
    {
      id: 'neighbor_help',
      headline: 'Neighbor offers use of generator for free',
      desc: 'The neighbors bought a whole-house generator and offer to run an extension cord during outages. Real goodwill.',
      utilityChange: -40, stressChange: -7,
      flavor: 'This is why you showed up for the block party.',
    },
    {
      id: 'dana_grant',
      headline: 'Dana\'s school receives AI transition grant',
      desc: 'A state education grant funds AI curriculum development. Dana leads the committee. Visibility and a small stipend.',
      savingsChange: 1800, danaJobChange: 8, stressChange: -6,
      flavor: 'The grant is real money. The political capital is worth more.',
    },
    {
      id: 'tyler_earns',
      headline: 'Tyler lands a paid internship',
      desc: 'Tyler gets a summer internship at a local tech firm doing AGI prompt work. He contributes to the household.',
      savingsChange: 1400, stressChange: -8, tylerStress: -10,
      flavor: 'He is seventeen and already earning more per hour than Marcus did at twenty-five.',
    },
    {
      id: 'home_appreciation',
      headline: 'Neighborhood home values rise on new development',
      desc: 'A new mixed-use development nearby pushes property values up. The Hendersons\' equity increases.',
      homeValueChange: 18000, stressChange: -3,
      flavor: 'On paper only. But paper equity is better than the alternative.',
    },
    {
      id: 'insurance_refund',
      headline: 'Insurance company issues dividend refund',
      desc: 'Fewer claims than projected — the insurer issues a small policyholder dividend.',
      savingsChange: 680, stressChange: -3,
      flavor: 'The letter says "Thank you for being a valued customer." Nobody reads the rest.',
    },
    {
      id: 'energy_rebate',
      headline: 'Federal clean energy rebate check arrives',
      desc: 'A federal rebate for home efficiency improvements — solar or HVAC — arrives unexpectedly.',
      savingsChange: 1200, stressChange: -4,
      flavor: 'The check was delayed fourteen months. It is still real money.',
    },
  ],

  // ── FORK CHOICES (roll 3-4) ──────────────────────────────────────────
  forks: [
    {
      id: 'neighbor_generator',
      headline: 'Neighbor\'s generator runs out of fuel during blackout',
      desc: 'Your elderly neighbor Mr. Kowalski is out of generator fuel during a three-day blackout. You have one 5-gallon can left.',
      optionA: {
        label: 'Give him the fuel',
        icon: '◎',
        outcome: 'Mr. Kowalski is okay. He remembers. Community trust deepens.',
        savingsChange: -45, stressChange: -4, stabilityChange: 25,
        flavor: 'He handed Marcus a pie two days later. That is not nothing.',
      },
      optionB: {
        label: 'Keep it — your family needs it',
        icon: '◆',
        outcome: 'Your house stays cool. Mr. Kowalski calls his son. He is fine. But he knows.',
        savingsChange: 0, stressChange: 2, stabilityChange: -15,
        flavor: 'Marcus told himself it was not his responsibility. He has not slept well since.',
      },
    },
    {
      id: 'found_wallet',
      headline: 'Tyler finds a wallet with $340 cash outside the grocery store',
      desc: 'Tyler finds a wallet. Cash inside, plus a driver\'s license with a local address.',
      optionA: {
        label: 'Return it — drive to the address',
        icon: '◎',
        outcome: 'An elderly woman answers the door. She cries. Tyler feels something he can\'t name.',
        savingsChange: 0, stressChange: -8, stabilityChange: 30, tylerStress: -12,
        flavor: 'Tyler talked about it at dinner. That almost never happens.',
      },
      optionB: {
        label: 'Keep the cash, drop the wallet at the store',
        icon: '◐',
        outcome: 'The family eats well this week. Tyler watches Marcus pocket it.',
        savingsChange: 340, stressChange: 3, stabilityChange: -20, tylerStress: 8,
        flavor: 'Marcus told himself it was just cash — whoever lost it has insurance. He is probably wrong.',
      },
    },
    {
      id: 'insurance_fraud',
      headline: 'Insurance adjuster offers to "round up" the damage claim',
      desc: 'After a storm, the adjuster suggests he can write the claim for $4,200 instead of the actual $1,800 — "happens all the time."',
      optionA: {
        label: 'Take the inflated claim',
        icon: '◐',
        outcome: 'You get $4,200. It feels fine until it doesn\'t. Risk of audit fires in 30% of playthroughs.',
        savingsChange: 4200, stressChange: 5, stabilityChange: -35,
        flavor: 'The extra $2,400 paid off one car loan. Marcus doesn\'t think about it. Much.',
        riskFlag: 'insurance_fraud',
      },
      optionB: {
        label: 'Take the honest claim',
        icon: '◆',
        outcome: 'You get $1,800. You sleep fine. Your premium doesn\'t spike next year.',
        savingsChange: 1800, stressChange: -3, stabilityChange: 15,
        flavor: 'The right thing. Marcus knows it. The $2,400 gap still stings.',
      },
    },
    {
      id: 'steal_supplies',
      headline: 'Neighbor\'s garage left open — expensive supplies visible',
      desc: 'Three weeks into a water crisis, your neighbor has a garage full of water filtration supplies and food storage. Their house has been empty for a week. They may have left.',
      optionA: {
        label: 'Take what you need — they abandoned it',
        icon: '◐',
        outcome: 'You take $600 in supplies. They did not abandon it. They come back.',
        savingsChange: 600, stressChange: 8, stabilityChange: -60,
        flavor: 'There is a police report. Your name is not on it. Yet.',
        riskFlag: 'theft',
      },
      optionB: {
        label: 'Leave it and find another way',
        icon: '◆',
        outcome: 'You pay full price at a price-gouging pop-up store. It hurts.',
        savingsChange: -480, stressChange: 4, stabilityChange: 20,
        flavor: 'The neighbor comes back. Waves at you from the driveway. You wave back.',
      },
    },
    {
      id: 'overtime_offer',
      headline: 'Marcus offered overtime — but it means missing Tyler\'s college visit',
      desc: 'The water authority needs emergency weekend coverage. $1,400 extra. Tyler\'s only campus visit of the year is the same weekend.',
      optionA: {
        label: 'Take the overtime',
        icon: '◆',
        outcome: 'You make $1,400 and cover the mortgage gap. Tyler goes without you.',
        savingsChange: 1400, stressChange: 6, tylerStress: 14,
        flavor: 'Tyler said it was fine. He did not look fine.',
      },
      optionB: {
        label: 'Go to the campus visit',
        icon: '◎',
        outcome: 'Tyler gets a day with his father at a real university. The mortgage is tight this month.',
        savingsChange: 0, stressChange: -8, tylerStress: -15,
        flavor: 'They stopped for burgers on the way back. Marcus paid in cash.',
      },
    },
    {
      id: 'sell_retirement',
      headline: 'Financial pressure builds — 401k has $42,000',
      desc: 'Cash flow is negative. The 401k has real money in it. Early withdrawal means a 10% penalty plus income tax — losing roughly $14,000 — but it clears the immediate crisis.',
      optionA: {
        label: 'Withdraw from the 401k',
        icon: '◐',
        outcome: 'Crisis resolved. Retirement security gone. The penalty is $14,000 you never get back.',
        savingsChange: 28000, retirementChange: -42000, stressChange: -8,
        flavor: 'The wire cleared in two days. Marcus stared at the confirmation for a long time.',
      },
      optionB: {
        label: 'Find another way — don\'t touch retirement',
        icon: '◆',
        outcome: 'The retirement account survives. The next three months are very tight.',
        savingsChange: 0, stressChange: 12,
        flavor: 'Dana started selling things on Facebook Marketplace. The old rowing machine went first.',
      },
    },
  ],
};

// ── ROLL THE DICE ─────────────────────────────────────────────────────────
export function rollWildcard(state) {
  const roll = Math.floor(Math.random() * 6) + 1;

  let pool, type;
  if (roll <= 2)      { pool = WILDCARD_OUTCOMES.bad;   type = 'bad'; }
  else if (roll >= 5) { pool = WILDCARD_OUTCOMES.good;  type = 'good'; }
  else                { pool = WILDCARD_OUTCOMES.forks; type = 'fork'; }

  // Weight toward unused outcomes
  const used = state.wildcardLog || [];
  const unused = pool.filter(o => !used.includes(o.id));
  const source = unused.length > 0 ? unused : pool;
  const outcome = source[Math.floor(Math.random() * source.length)];

  return { roll, type, outcome };
}

// Apply a non-fork wildcard outcome directly to state
export function applyWildcardOutcome(state, outcome) {
  return {
    ...state,
    savings:         Math.max(0, (state.savings||0) + (outcome.savingsChange||0)),
    familyStress:    Math.min(100, Math.max(0, (state.familyStress||0) + (outcome.stressChange||0))),
    marcusJobSecurity: Math.min(100, Math.max(0, (state.marcusJobSecurity||0) + (outcome.marcusJobChange||0))),
    danaJobSecurity:   Math.min(100, Math.max(0, (state.danaJobSecurity||0)   + (outcome.danaJobChange||0))),
    stabilityScore:    Math.min(1000, Math.max(0, (state.stabilityScore||0)   + (outcome.stabilityChange||0))),
    homeValue:         (state.homeValue||285000) + (outcome.homeValueChange||0),
    houseStress:       Math.min(100, Math.max(0, (state.houseStress||0) + (outcome.houseStress||0))),
    tylerStress:       Math.min(100, Math.max(0, (state.tylerStress||0) + (outcome.tylerStress||0))),
    gasFuel:           Math.max(80, (state.gasFuel||320) + (outcome.gasFuelChange||0)),
    retirementBalance: Math.max(0, (state.retirementBalance||42000) + (outcome.retirementChange||0)),
    wildcardRolls:     (state.wildcardRolls||0) + 1,
    wildcardThisQtr:   true,
    wildcardLog:       [...(state.wildcardLog||[]), outcome.id],
    riskFlags:         outcome.riskFlag
      ? [...(state.riskFlags||[]), { flag: outcome.riskFlag, turn: state.turnNumber }]
      : (state.riskFlags||[]),
  };
}

// Apply a fork choice
export function applyForkChoice(state, fork, choiceKey) {
  const choice = fork[choiceKey]; // optionA or optionB
  return applyWildcardOutcome(state, choice);
}
