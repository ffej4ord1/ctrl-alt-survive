// ── WORLD PRESSURE SYSTEM ─────────────────────────────────────────────────
// Specific, priced metrics derived from the abstract pressure meters
// Each metric has a value, unit, color thresholds, and delta tracking

// ── FUEL PRICE ────────────────────────────────────────────────────────────
export function getFuelPrice(state) {
  const base    = 3.10;
  const warMult = 1 + ((state.geopoliticalWar||22) * 0.006);
  const resMult = 1 + ((state.resourceScarcity||28) * 0.004);
  const price   = parseFloat((base * warMult * resMult).toFixed(2));
  return {
    key: 'fuelPrice', label: 'Avg Fuel', unit: '$/gal',
    value: price, display: `$${price.toFixed(2)}`,
    color: price < 3.50 ? 'var(--green2)' : price < 5.00 ? 'var(--amber)' : 'var(--red2)',
    status: price < 3.50 ? 'Normal' : price < 5.00 ? 'Elevated' : 'Crisis',
  };
}

// ── WATER AVAILABILITY ────────────────────────────────────────────────────
export function getWaterAvailability(state) {
  // Starts at 100%, declines with resource scarcity and climate
  const base = 100 - ((state.resourceScarcity||28) * 0.5) - ((state.climateDisruption||35) * 0.2);
  const pct  = Math.max(20, Math.round(base));
  return {
    key: 'waterAvail', label: 'Water Supply', unit: '% capacity',
    value: pct, display: `${pct}%`,
    color: pct > 75 ? 'var(--green2)' : pct > 55 ? 'var(--amber)' : 'var(--red2)',
    status: pct > 75 ? 'Stable' : pct > 55 ? 'Stressed' : pct > 35 ? 'Critical' : 'Crisis',
    // Trigger water filtration expense when below 60
    triggerFiltration: pct <= 60,
  };
}

// ── STORM SEVERITY ────────────────────────────────────────────────────────
export function getStormSeverity(state) {
  const raw = Math.round((state.climateDisruption||35) * 0.8 + (state.resourceScarcity||28) * 0.2);
  const idx = Math.min(100, raw);
  const label = idx < 25 ? 'Low' : idx < 50 ? 'Moderate' : idx < 75 ? 'Elevated' : 'Severe';
  return {
    key: 'stormSeverity', label: 'Storm Risk', unit: 'index',
    value: idx, display: label,
    color: idx < 25 ? 'var(--green2)' : idx < 50 ? 'var(--amber)' : idx < 75 ? 'var(--rust2,#C05030)' : 'var(--red2)',
    status: label,
  };
}

// ── HEAT INDEX DAYS ───────────────────────────────────────────────────────
export function getHeatIndexDays(state) {
  const base  = 18; // days above 105F heat index in 2026 Central Florida
  const added = Math.round((state.climateDisruption||35) * 0.6);
  const days  = Math.min(120, base + added);
  return {
    key: 'heatDays', label: 'Extreme Heat', unit: 'days/yr',
    value: days, display: `${days} days`,
    color: days < 25 ? 'var(--green2)' : days < 45 ? 'var(--amber)' : 'var(--red2)',
    status: days < 25 ? 'Normal' : days < 45 ? 'Concerning' : 'Dangerous',
    // Drives power costs and mortality events
    triggerDeaths: days >= 50,
  };
}

// ── FOOD COST INDEX ───────────────────────────────────────────────────────
export function getFoodCostIndex(state) {
  const base  = 310; // weekly grocery cost for family of 4 in Orlando, 2026
  const mult  = 1 + ((state.resourceScarcity||28) * 0.004)
                  + ((state.geopoliticalWar||22)   * 0.003)
                  + ((state.climateDisruption||35)  * 0.002);
  const weekly = Math.round(base * mult);
  const monthly = weekly * 4;
  return {
    key: 'foodCost', label: 'Food Cost', unit: '$/wk family',
    value: weekly, display: `$${weekly}/wk`,
    monthly,
    color: weekly < 340 ? 'var(--green2)' : weekly < 420 ? 'var(--amber)' : 'var(--red2)',
    status: weekly < 340 ? 'Stable' : weekly < 420 ? 'Rising' : 'Unaffordable',
    // When weekly > family budget implies trigger grocery expense increase
    triggerGroceryIncrease: monthly > (state.groceries||1200),
  };
}

// ── SOCIAL COHESION ───────────────────────────────────────────────────────
export function getSocialCohesion(state) {
  const base = 78;
  const decline = ((state.religiousRadical||18) * 0.3)
                + ((state.apocalypticBelief||15) * 0.3)
                + ((state.governanceShift||30)   * 0.1)
                + ((state.agiDisruption||12)     * 0.05);
  const pct = Math.max(5, Math.round(base - decline));
  return {
    key: 'socialCohesion', label: 'Social Cohesion', unit: '%',
    value: pct, display: `${pct}%`,
    color: pct > 60 ? 'var(--green2)' : pct > 40 ? 'var(--amber)' : 'var(--red2)',
    status: pct > 60 ? 'Stable' : pct > 40 ? 'Fraying' : pct > 25 ? 'Breaking' : 'Collapsed',
  };
}

// ── ALL METRICS BUNDLE ────────────────────────────────────────────────────
export function getAllMetrics(state) {
  return {
    fuelPrice:     getFuelPrice(state),
    waterAvail:    getWaterAvailability(state),
    stormSeverity: getStormSeverity(state),
    heatDays:      getHeatIndexDays(state),
    foodCost:      getFoodCostIndex(state),
    socialCohesion:getSocialCohesion(state),
  };
}

// ── AUTO-APPLY METRIC EFFECTS TO FAMILY BUDGET ────────────────────────────
// Called each quarter — adjusts family expenses based on world conditions
export function applyMetricEffects(state) {
  let next = { ...state };
  const food   = getFoodCostIndex(state);
  const water  = getWaterAvailability(state);
  const heat   = getHeatIndexDays(state);
  const fuel   = getFuelPrice(state);

  // Food cost drives grocery expense
  if (food.triggerGroceryIncrease) {
    next.groceries = Math.max(next.groceries||1200, food.monthly);
  }

  // Fuel price drives gas expense (2 cars, ~80 gallons/month combined)
  const fuelExpense = Math.round(fuel.value * 80);
  if (fuelExpense > (next.gasFuel||320)) {
    next.gasFuel = fuelExpense;
  }

  // Water crisis triggers filtration expense
  if (water.triggerFiltration && !(next.waterFiltration)) {
    next.waterFiltration = 60; // $60/month RO filter
    next.waterGarbage = Math.max(next.waterGarbage||85, (next.waterGarbage||85) + 60);
  }

  // Extreme heat drives utility costs up
  if (heat.days > 45 && next.year >= 3) {
    const heatPremium = Math.round((heat.value - 45) * 3);
    next.utilities = Math.max(next.utilities||320, (next.utilities||320) + heatPremium);
  }

  return next;
}

// ── DELTA COLOR ───────────────────────────────────────────────────────────
export function getDeltaColor(current, previous, higherIsBad = true) {
  if (previous === undefined || previous === null) return null;
  const diff = current - previous;
  if (Math.abs(diff) < 0.01) return null;
  if (higherIsBad) {
    return diff > 0 ? 'var(--red2)' : 'var(--green2)';
  }
  return diff > 0 ? 'var(--green2)' : 'var(--red2)';
}
