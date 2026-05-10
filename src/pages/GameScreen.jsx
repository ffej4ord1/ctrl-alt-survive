import React, { useState, useEffect, useCallback, useRef } from 'react';
import Dashboard from '../components/Dashboard';
import FamilyPanel from '../components/FamilyPanel';
import GameLog from '../components/GameLog';
import DecisionMatrix from '../components/DecisionMatrix';
import NewsPanel from '../components/NewsPanel';
import FiveYearJourney from '../components/FiveYearJourney';
import { generateChronicleEntries } from '../lib/familyChronicle';
import { applyMetricEffects, getAllMetrics } from '../lib/worldPressure';
import { selectBreakingAlert, applyAlertEffects } from '../lib/breakingNews';
import BreakingNewsAlert from '../components/BreakingNewsAlert';
import FamilySnapshot, { buildSnapshot } from '../components/FamilySnapshot';
import NarrationToggle from '../components/NarrationToggle';
import { speakNarration, speakAlert, stopNarration, onSpeak } from '../lib/narration';
import { API_KEY } from '../lib/narrator';
import AudioIndicator from '../components/AudioIndicator';
import { getSchoolArcEvents, SCHOOL_CLOSURE_OPTIONS } from '../lib/schoolArc';
import { getLiveNewspaper, applyNewspaperEffects } from '../lib/liveNews';
import { addMemoryEntry, getCredibilityGap } from '../lib/worldMemory';
import LivingNewspaper from '../components/LivingNewspaper';
import RetirementPanel from '../components/RetirementPanel';
import InvestmentModal from '../components/InvestmentModal';
import EventOverlay from '../components/EventOverlay';
import OffGridModal from '../components/OffGridModal';
import BudgetPanel from '../components/BudgetPanel';
import HousePanel from '../components/HousePanel';
import {
  INITIAL_STATE, applyQuarterlyIncome, applyAIResponse,
  checkEndConditions, applyAnnualInflation, getCommunityComparison,
  getMonthlyCashFlow, applyMortgagePayment, applyHomeValueShift, applyPassiveJobDecay,
  applyOffGridBudget, getOffGridBudgetChanges,
  QUARTERS, YEAR_LABELS,
} from '../lib/gameState';
import { callNarrator, getGameIntro, getQuarterlyHeadline } from '../lib/narrator';

const STORAGE_KEY = 'ctrl_alt_survive_v2';

// Detect off-grid intent in custom decisions
const OFF_GRID_TRIGGERS = ['woods','forest','off grid','off-grid','homestead','rural','farm','wilderness','cabin','leave city','escape','bunker','commune','countryside','countryside','self sufficient'];

function isOffGridDecision(text) {
  const lower = text.toLowerCase();
  return OFF_GRID_TRIGGERS.some(t => lower.includes(t));
}

function load() {
  try { const s = localStorage.getItem(STORAGE_KEY); if (s) return JSON.parse(s); } catch {}
  return null;
}
function persist(s) {
  try { const { history,...r } = s; localStorage.setItem(STORAGE_KEY, JSON.stringify({...r,history:[]})); } catch {}
}

export default function GameScreen({ onGameEnd }) {
  const [state,        setState]       = useState(null);
  const [log,          setLog]         = useState([]);
  const [loading,      setLoading]     = useState(true);
  const [headline,     setHeadline]    = useState('');
  const [investment,   setInvestment]  = useState(null);
  const [eventOverlay, setEventOverlay]= useState(null);
  const [offGridOpen,  setOffGridOpen] = useState(false);
  const [deltaFlash,   setDeltaFlash]  = useState({});
  const [budgetOpen,   setBudgetOpen]  = useState(false); // collapsed by default
  const [highlights,   setHighlights]  = useState({});
  const [chronicle,    setChronicle]   = useState([]);
  const [breakingAlert, setBreakingAlert] = useState(null);
  const [prevStateSnap, setPrevStateSnap] = useState(null);
  const [snapshot,      setSnapshot]      = useState(null);
  const [audioPlaying,  setAudioPlaying]  = useState(null);
  const [newspaper,     setNewspaper]     = useState(null);
  const [paperLoading,  setPaperLoading]  = useState(false); // { text, type }
  const prevStateRef = React.useRef(null);

  // Register audio callback so AudioIndicator knows when speech fires
  React.useEffect(() => {
    onSpeak((text, type) => {
      setAudioPlaying({ text, type });
    });
  }, []);
  const [headlineLoading, setHeadlineLoading] = useState(false);
  const [inited,       setInited]      = useState(false);
  const pendingAction = useRef(null);

  useEffect(() => {
    if (inited) return;
    setInited(true);
    const saved = load();
    if (saved?.turnNumber > 0) {
      // Patch old saves missing house value fields
      const patched = {
        homeValue:         285000,
        mortgageBalance:   187000,
        homePurchasePrice: 285000,
        waterGarbage:      85,
        carInsurance:      220,
        homeInsurance:     160,
        marcusAge:         46,
        danaAge:           44,
        seenAlerts:        [],
        schoolEventsSeen:  [],
        schoolClosureDecided: false,
        worldMemory: [],
        wildcardRolls:     0,
        wildcardThisQtr:   false,
        wildcardLog:       [],
        ...saved,
      };
      setState(patched);
      setLog([{ type:'sys', text:`Resumed — ${QUARTERS[saved.quarter-1]} ${YEAR_LABELS[saved.year-1]}` }]);
      setHeadline(saved.lastHeadline || '');
      setLoading(false);
    } else { startNew(); }
  }, [inited]);

  async function startNew() {
    setLoading(true);
    localStorage.removeItem(STORAGE_KEY);
    const fresh = { ...INITIAL_STATE, turnNumber:0 };
    try {
      const { parsed, history } = await getGameIntro();
      const ns = { ...fresh, history };
      setState(ns); persist(ns);
      if (parsed.headline) setHeadline(parsed.headline);
      const ents = [];
      if (parsed.narrative)   ents.push({ type:'narr', text:parsed.narrative });
      if (parsed.family_note) ents.push({ type:'sys',  text:parsed.family_note });
      setLog(ents);
    } catch(e) {
      setState(fresh);
      setLog([{ type:'narr', text:"Marcus backs the truck out at 6:45am. Dana waves from the kitchen window. Tyler is on his phone reading about something called AGI. Aiden is looking for his jacket. A normal Tuesday in January 2026." }]);
    }
    setLoading(false);
  }

  function advanceTime(s) {
    let q = s.quarter + 1, y = s.year;
    if (q > 4) { q = 1; y++; }
    return { ...s, quarter:q, year:y, wildcardThisQtr: false };
  }

  function flashDeltas(prev, next) {
    const d = {};
    [['savings',200],['familyStress',3],['marcusJobSecurity',3],['danaJobSecurity',3]].forEach(([f,min]) => {
      const diff = Math.round((next[f]||0)-(prev[f]||0));
      if (Math.abs(diff) >= min) d[f] = diff;
    });
    setDeltaFlash(d);
    setTimeout(() => setDeltaFlash({}), 2800);
  }

  const handleDecision = useCallback(async (action, investmentData, offGridData) => {
    if (loading || !state) return;
    setLoading(true);

    const displayAction = action + (investmentData?.amount ? ` ($${investmentData.amount.toLocaleString()})` : '');
    setLog(prev => [...prev, { type:'player', text: displayAction }]);
    setHighlights({});

    try {
      const timed    = advanceTime(state);
      const newTurn  = (state.turnNumber||0) + 1;
      const inflated = (timed.quarter===1 && timed.year>1) ? applyAnnualInflation(timed) : timed;
      const mortgaged   = applyMortgagePayment(inflated);
      const houseShifted= applyHomeValueShift(mortgaged);
      const jobDecayed  = applyPassiveJobDecay(houseShifted);
      const metriced    = applyMetricEffects(jobDecayed);
      const incomed     = applyQuarterlyIncome(metriced);

      // Pre-apply direct numeric changes (investment purchases, off-grid migration)
      let preState = { ...incomed, turnNumber:newTurn };

      if (investmentData?.amount) {
        preState.savings = Math.max(0, preState.savings - investmentData.amount);
        if (investmentData.monthlyOffset) preState.utilityOffset = (preState.utilityOffset||0) + investmentData.monthlyOffset;
        if (investmentData.insuranceSave) preState.insurance     = Math.max(80, preState.insurance - investmentData.insuranceSave);
        if (investmentData.jobBoost)      preState.marcusJobSecurity = Math.min(100, preState.marcusJobSecurity + investmentData.jobBoost);
        if (investmentData.monthlyOffset && Math.abs(investmentData.monthlyOffset) > 100) preState.solarInstalled = true;
      }

      if (offGridData) {
        // 1. Net savings from house sale (equity ~$98K minus moving costs ~$15K)
        const equity = Math.max(0, (preState.homeValue||285000) - (preState.mortgageBalance||187000));
        const netProceeds = Math.max(0, equity - 15000);
        preState.savings = preState.savings + netProceeds;

        // 2. Reconfigure entire budget for off-grid life
        preState = applyOffGridBudget(preState, offGridData.scenario);

        // 3. Income changes by scenario
        preState.marcusIncome = offGridData.incomeReplacement || 0;
        preState.danaIncome   = 0;  // Dana loses her job

        // 4. Other flags
        preState.offGridSince    = preState.year;
        preState.offGridScenario = offGridData.scenario;
        preState.familyStress    = Math.max(0, preState.familyStress - 10);
        preState.marcusJobSecurity = 0;
        preState.danaJobSecurity   = 0;
      }

      const enriched = offGridData
        ? `Move family off-grid using ${offGridData.scenario} survival method — Marcus income $${preState.marcusIncome}/mo, no healthcare, no mortgage`
        : investmentData?.amount
          ? `${action} — investing $${investmentData.amount.toLocaleString()}`
          : action;

      const { parsed, newHistory } = await callNarrator(
        { ...preState, lastHeadline: headline }, enriched
      );

      const updated    = applyAIResponse(preState, parsed);
      const finalState = { ...updated, history:newHistory, lastHeadline:parsed.headline||headline };

      flashDeltas(state, finalState);

      const entries = [];
      if (parsed.headline) setHeadline(parsed.headline);
      if (parsed.narrative) entries.push({ type:'narr', text:parsed.narrative });

      if (parsed.event_type !== 'none' && parsed.event_desc) {
        const isGood  = ['windfall','job_opportunity'].includes(parsed.event_type);
        const isDeath = parsed.event_type==='death' || parsed.marcus_dies || parsed.dana_dies || parsed.tyler_dies || parsed.aiden_dies;
        const isCrisis= isDeath || ['health','job_threat'].includes(parsed.event_type);
        entries.push({ type: isGood?'good':isCrisis?'crisis':'event', text:parsed.event_desc });
        if (isCrisis||isGood) setEventOverlay({ type:parsed.event_type, desc:parsed.event_desc, isGood, isDeath });
      }

      if (offGridData) {
        entries.push({ type:'event', text:`The Hendersons leave ${YEAR_LABELS[state.year-1]} behind. The house sells. The commutes end. The mortgage disappears. So does the salary, the health plan, and most of the budget.` });
        // Show specific budget changes
        const budgetChanges = getOffGridBudgetChanges(state, preState);
        budgetChanges.forEach(ch => {
          if (ch.after === 0) {
            entries.push({ type:'good', text:`${ch.label}: $${ch.before.toLocaleString()}/mo → $0 (eliminated)` });
          } else if (ch.diff < 0) {
            entries.push({ type:'good', text:`${ch.label}: $${ch.before.toLocaleString()}/mo → $${ch.after.toLocaleString()}/mo (reduced)` });
          } else {
            entries.push({ type:'event', text:`${ch.label}: $${ch.before.toLocaleString()}/mo → $${ch.after.toLocaleString()}/mo` });
          }
        });
      }

      if (parsed.utility_offset_change < 0) entries.push({ type:'good', text:`Solar installed — utility costs down $${Math.abs(parsed.utility_offset_change)}/month permanently.` });
      if (parsed.income_boost_change  > 0) entries.push({ type:'good', text:`New income stream: +$${parsed.income_boost_change}/month from here on.` });
      if (parsed.family_note) entries.push({ type:'sys', text:parsed.family_note });

      const comp = getCommunityComparison(finalState);
      if (newTurn % 4 === 0) entries.push({ type:'sys', text:`Community standing: ${comp.label} of all players at this point in the game.` });

      setLog(prev => [...prev, ...entries]);

      const endResult = checkEndConditions(finalState);
      if (endResult) {
        const endState = { ...finalState, ...endResult };
        setState(endState); persist(endState);
        setTimeout(() => onGameEnd(endState), endResult.gameWon ? 2000 : 1500);
      } else {
        // Generate chronicle entries for this quarter
        const newEntries = generateChronicleEntries(finalState, prevStateRef.current, parsed);
        if (newEntries.length > 0) {
          setChronicle(prev => [...prev, ...newEntries].slice(-40)); // keep last 40
        }
        setPrevStateSnap(state);
        prevStateRef.current = finalState;

        // Fire school arc events for this quarter
        const schoolEvents = getSchoolArcEvents(finalState.year, finalState.quarter, finalState);
        let schoolState = { ...finalState };
        schoolEvents.forEach(ev => {
          // Apply effects
          if (ev.familyEffects) {
            const f = ev.familyEffects;
            if (f.danaStress)        schoolState.danaStress        = Math.min(100, (schoolState.danaStress||20)       + f.danaStress);
            if (f.familyStress)      schoolState.familyStress      = Math.min(100, (schoolState.familyStress||22)     + f.familyStress);
            if (f.danaJobSecurity)   schoolState.danaJobSecurity   = Math.min(100, Math.max(0,(schoolState.danaJobSecurity||90)+f.danaJobSecurity));
          }
          if (ev.budgetEffect?.danaIncome) {
            schoolState.danaIncome = (schoolState.danaIncome||2980) + ev.budgetEffect.danaIncome;
          }
          schoolState.schoolEventsSeen = [...(schoolState.schoolEventsSeen||[]), ev.id];
          // Add to log
          entries.push({ type:'event', text:`School update: ${ev.headline}` });
          if (ev.situationUpdate?.dana) {
            entries.push({ type:'sys', text:`Dana: ${ev.situationUpdate.dana}` });
          }
        });

        // Build and show family snapshot
        const snap = buildSnapshot(
          schoolState, state, parsed,
          QUARTERS[(schoolState.quarter-1)%4] + ' ' + YEAR_LABELS[(schoolState.year-1)]
        );
        if (snap) {
          setTimeout(() => setSnapshot(snap), 1200);
        }

        // Update world memory
        const newMemory = addMemoryEntry(schoolState, {
          decision: enriched,
          narrative: parsed?.narrative?.slice(0, 80),
          key: parsed?.event_type !== 'none' ? parsed?.event_type : null,
        });
        schoolState = { ...schoolState, worldMemory: newMemory };

        // Apply credibility gap effects
        const gaps = getCredibilityGap(schoolState);
        gaps.forEach(gap => {
          if (gap.meter && gap.impact) {
            schoolState[gap.meter] = Math.min(100, (schoolState[gap.meter]||0) + (gap.impact * 0.3));
          }
        });

        // Speak narration if enabled
        if (parsed) speakNarration(parsed);

        // Fetch live newspaper for next quarter (async, non-blocking)
        setPaperLoading(true);
        getLiveNewspaper(schoolState, API_KEY).then(result => {
          if (result.success && result.data) {
            setNewspaper(result.data);
            const withPaper = applyNewspaperEffects(schoolState, result.data);
            schoolState = withPaper;
          }
          setPaperLoading(false);
        }).catch(() => setPaperLoading(false));

        setState(schoolState); persist(schoolState);

        // Schedule breaking news alert at random time between 3-9 seconds
        const alert = selectBreakingAlert(finalState);
        if (alert) {
          const delay = 3000 + Math.random() * 6000;
          setTimeout(() => {
            setBreakingAlert(alert);
          speakAlert(alert.headline);
          }, delay);
        }
        // Pre-fetch next quarter's headline so decisions are ready
        setHeadlineLoading(true);
        getQuarterlyHeadline(finalState).then(h => {
          if (h) setHeadline(h);
          setHeadlineLoading(false);
        }).catch(() => setHeadlineLoading(false));
      }

    } catch(err) {
      console.error(err);
      setLog(prev => [...prev, { type:'sys', text:`[Error: ${err.message}]` }]);
    }

    setLoading(false);
  }, [loading, state, headline, onGameEnd]);

  // Intercept decisions to check for off-grid or investment modals
  function handleDecisionIntercepted(decision) {
    // School closure decisions don't go to AI — they apply directly
    if (['school_keep_open','school_recommend_closure','school_go_public'].includes(decision.id)) {
      handleSchoolClosure(decision.id);
      return;
    }
    if (loading) return;

    // Check for off-grid intent
    if (isOffGridDecision(decision.detail) && !state.offGrid) {
      pendingAction.current = decision.detail;
      setOffGridOpen(true);
      return;
    }

    // Check for investment prompt
    if (decision.investmentKey) {
      pendingAction.current = decision.detail;
      setInvestment(decision.investmentKey);
      return;
    }

    handleDecision(decision.detail);
  }

  function handleInvestmentConfirm(opt) {
    setInvestment(null);
    handleDecision(pendingAction.current, opt);
    pendingAction.current = null;
  }

  function handleOffGridConfirm(data) {
    setOffGridOpen(false);
    handleDecision(pendingAction.current, null, data);
    pendingAction.current = null;
  }

  // Wildcard applied directly to state (no AI call needed)
  // Apply news article effects to state when player reads an article
  function handleArticleRead(article) {
    if (!article) return;
    let next = { ...state };

    // Apply pressure effects
    if (article.pressureEffects) {
      const p = article.pressureEffects;
      if (p.agiDisruption)    next.agiDisruption    = Math.min(100, (next.agiDisruption||0)    + p.agiDisruption);
      if (p.resourceScarcity) next.resourceScarcity = Math.min(100, (next.resourceScarcity||0) + p.resourceScarcity);
      if (p.climateDisruption)next.climateDisruption= Math.min(100, (next.climateDisruption||0)+ p.climateDisruption);
      if (p.geopoliticalWar)  next.geopoliticalWar  = Math.min(100, (next.geopoliticalWar||0)  + p.geopoliticalWar);
      if (p.governanceShift)  next.governanceShift  = Math.min(100, (next.governanceShift||0)  + p.governanceShift);
      if (p.religiousRadical) next.religiousRadical = Math.min(100, (next.religiousRadical||0)  + p.religiousRadical);
      if (p.apocalypticBelief)next.apocalypticBelief= Math.min(100, (next.apocalypticBelief||0)+ p.apocalypticBelief);
      if (p.familyStress)     next.familyStress     = Math.min(100, (next.familyStress||0)     + p.familyStress);
    }

    // Apply family financial effects
    if (article.familyEffects) {
      const f = article.familyEffects;
      if (f.savings)           next.savings           = Math.max(0,   (next.savings||0)           + f.savings);
      if (f.homeValue)         next.homeValue         = Math.max(0,   (next.homeValue||285000)     + f.homeValue);
      if (f.homeInsurance)     next.homeInsurance     = Math.max(0,   (next.homeInsurance||160)    + f.homeInsurance);
      if (f.gasFuel)           next.gasFuel           = Math.max(0,   (next.gasFuel||320)          + f.gasFuel);
      if (f.utilities)         next.utilities         = Math.max(0,   (next.utilities||320)        + f.utilities);
      if (f.waterGarbage)      next.waterGarbage      = Math.max(0,   (next.waterGarbage||85)      + f.waterGarbage);
      if (f.marcusJobSecurity) next.marcusJobSecurity = Math.min(100, Math.max(0, (next.marcusJobSecurity||95) + f.marcusJobSecurity));
      if (f.danaJobSecurity)   next.danaJobSecurity   = Math.min(100, Math.max(0, (next.danaJobSecurity||90)   + f.danaJobSecurity));
      if (f.stabilityScore)    next.stabilityScore    = Math.min(1000,Math.max(0, (next.stabilityScore||680)   + f.stabilityScore));
      if (f.marcusStress)      next.marcusStress      = Math.min(100, Math.max(0, (next.marcusStress||20)      + f.marcusStress));
      if (f.danaStress)        next.danaStress        = Math.min(100, Math.max(0, (next.danaStress||20)        + f.danaStress));
      if (f.tylerStress)       next.tylerStress       = Math.min(100, Math.max(0, (next.tylerStress||15)       + f.tylerStress));
      if (f.familyStress)      next.familyStress      = Math.min(100, Math.max(0, (next.familyStress||22)      + f.familyStress));
    }

    flashDeltas(state, next);
    setState(next);
    persist(next);

    // Add a brief log note
    const effects = [];
    if (article.familyEffects?.savings)       effects.push(`Savings ${article.familyEffects.savings > 0 ? '+' : ''}$${article.familyEffects.savings.toLocaleString()}`);
    if (article.familyEffects?.homeInsurance) effects.push(`Home insurance +$${article.familyEffects.homeInsurance}/mo`);
    if (article.familyEffects?.gasFuel)       effects.push(`Gas costs +$${article.familyEffects.gasFuel}/mo`);
    if (article.familyEffects?.utilities)     effects.push(`Utilities +$${article.familyEffects.utilities}/mo`);
    if (effects.length > 0) {
      setLog(prev => [...prev, { type: 'event', text: `News impact: ${effects.join(', ')}` }]);
    }
  }

  function handleSnapshotDismissed() {
    setSnapshot(null);
  }

  function handleAlertDismissed() {
    if (!breakingAlert) return;
    const updated = applyAlertEffects(state, breakingAlert);
    flashDeltas(state, updated);
    setState(updated);
    persist(updated);
    setBreakingAlert(null);
    // Add to log
    setLog(prev => [...prev, { type:'crisis', text:`ALERT: ${breakingAlert.headline}` }]);
  }

  // Handle school closure decision outcomes
  function handleSchoolClosure(decisionId) {
    const option = decisionId === 'school_keep_open'         ? SCHOOL_CLOSURE_OPTIONS.keep_open
                 : decisionId === 'school_recommend_closure' ? SCHOOL_CLOSURE_OPTIONS.recommend_closure
                 : decisionId === 'school_go_public'         ? SCHOOL_CLOSURE_OPTIONS.go_public
                 : null;
    if (!option) return false;
    const updated = {
      ...state,
      schoolClosureDecided: true,
      danaStress:       Math.min(100, Math.max(0,(state.danaStress||20)     + (option.effects.danaStress||0))),
      familyStress:     Math.min(100, Math.max(0,(state.familyStress||22)   + (option.effects.familyStress||0))),
      danaJobSecurity:  Math.min(100, Math.max(0,(state.danaJobSecurity||90) + (option.effects.danaJobSecurity||0))),
      stabilityScore:   Math.min(1000,Math.max(0,(state.stabilityScore||680) + (option.effects.stabilityScore||0))),
    };
    setLog(prev => [...prev, { type:'event', text:option.chronicle }]);
    setState(updated); persist(updated);
    return true;
  }

  function handleWildcard(newState, result) {
    const entries = [];
    entries.push({ type: result.type === 'bad' ? 'crisis' : result.type === 'good' ? 'good' : 'event',
      text: result.outcome.headline });
    if (result.outcome.flavor) entries.push({ type: 'sys', text: result.outcome.flavor });
    setLog(prev => [...prev, ...entries]);
    setState(newState);
    persist(newState);
    flashDeltas(state, newState);
  }

  function handleBudgetUpdate(key, newVal) {
    const updated = { ...state, [key]: newVal };
    setState(updated);
    persist(updated);
  }

  if (!state) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:18 }}>
      <div className="pulse" style={{ width:10, height:10, borderRadius:'50%', background:'var(--amber)' }} />
      <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.78rem', color:'var(--text3)', letterSpacing:'0.1em' }}>Loading the Henderson family...</span>
    </div>
  );

  const comp = getCommunityComparison(state);
  const cf   = getMonthlyCashFlow(state);

  return (
    <div style={{ maxWidth:900, margin:'0 auto', minHeight:'100vh', display:'flex', flexDirection:'column', borderLeft:'1px solid var(--border)', borderRight:'1px solid var(--border)', position:'relative' }}>

      {/* Header */}
      <div style={{ position:'sticky', top:0, zIndex:10, background:'var(--bg)' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'11px 22px', borderBottom:'1px solid var(--border)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:14 }}>
            <h1 style={{ fontFamily:'var(--ff-mono)', fontSize:'1.05rem', fontWeight:500, letterSpacing:'-0.02em', color:'var(--text)', display:'flex', alignItems:'baseline', gap:2 }}>
              <span style={{color:'var(--amber)'}}>CTRL</span>
              <span style={{color:'var(--text3)',margin:'0 3px'}}>//</span>
              <span style={{color:'var(--amber)'}}>ALT</span>
              <span style={{color:'var(--text3)',margin:'0 3px'}}>//</span>
              <span style={{fontFamily:'var(--ff-head)',fontWeight:900,color:'var(--text)'}}>Survive</span>
            </h1>
            <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.66rem', color:'var(--text3)', letterSpacing:'0.05em' }}>
              Turn {state.turnNumber||0} of 20
            </span>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.65rem', padding:'3px 11px', borderRadius:14, border:`1px solid ${comp.color}`, color:comp.color, background:comp.pct<90?'rgba(200,50,50,0.08)':'transparent' }}>
              {comp.label}
            </span>
            <NarrationToggle />
          <button className="btn-ghost" onClick={startNew} style={{ fontSize:'0.7rem', padding:'5px 13px' }}>New Game</button>
          </div>
        </div>
        <Dashboard state={state} deltas={deltaFlash} highlights={highlights} prevState={prevStateSnap} />
        <BudgetPanel
          state={state}
          onUpdateBudget={handleBudgetUpdate}
          collapsed={!budgetOpen}
          onToggle={() => setBudgetOpen(o => !o)}
          highlights={highlights}
        />
        <RetirementPanel state={state} />
        <HousePanel state={state} />
        <FamilyPanel state={state} />
      </div>
      <div style={{ padding:'8px 22px 0' }}>
        <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
          <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:'var(--text3)', letterSpacing:'0.08em' }}>FIVE-YEAR JOURNEY — {QUARTERS[(state.quarter-1)%4]} {YEAR_LABELS[(state.year-1)]}</span>
          <span style={{ fontFamily:'var(--ff-mono)', fontSize:'0.6rem', color:'var(--text3)' }}>{state.turnNumber||0}/20</span>
        </div>
        <div style={{ height:4, background:'var(--bg3)', borderRadius:2, overflow:'hidden' }}>
          <div style={{ height:'100%', background:'var(--amber)', borderRadius:2, width:`${((state.turnNumber||0)/20)*100}%`, transition:'width 0.7s ease' }} />
        </div>
      </div>

      {/* Five Year Journey — below family panel */}
      <FiveYearJourney state={state} chronicle={chronicle} />

      {/* Log + decisions */}
      <div style={{ flex:1, display:'flex', flexDirection:'column' }}>
        <GameLog entries={log} loading={loading} />
        <hr className="divider" />
        <DecisionMatrix state={state} headline={headline} onDecide={handleDecisionIntercepted} onWildcard={handleWildcard} onHover={setHighlights} loading={loading} />
      </div>

      {/* Living newspaper + scripted news */}
      <LivingNewspaper
        newspaper={newspaper}
        loading={paperLoading}
        quarterLabel={QUARTERS[(state.quarter-1)%4] + ' ' + YEAR_LABELS[(state.year-1)]}
      />
      <NewsPanel state={state} aiHeadline={headline} onArticleRead={handleArticleRead} />

      {/* Audio playback indicator */}
      {audioPlaying && (
        <AudioIndicator
          text={audioPlaying.text}
          type={audioPlaying.type}
          onDismiss={() => setAudioPlaying(null)}
        />
      )}

      {/* Family snapshot — quarterly story moment */}
      {snapshot && !breakingAlert && (
        <FamilySnapshot snapshot={snapshot} onDismiss={handleSnapshotDismissed} />
      )}

      {/* Breaking news alert */}
      {breakingAlert && (
        <BreakingNewsAlert alert={breakingAlert} onDismiss={handleAlertDismissed} />
      )}

      {/* Modals */}
      {investment && (
        <InvestmentModal investmentKey={investment} onConfirm={handleInvestmentConfirm} onSkip={()=>{ setInvestment(null); handleDecision(pendingAction.current); pendingAction.current=null; }} savings={state.savings} />
      )}
      {eventOverlay && <EventOverlay event={eventOverlay} onDismiss={()=>setEventOverlay(null)} />}
      {offGridOpen  && <OffGridModal onConfirm={handleOffGridConfirm} onCancel={()=>{ setOffGridOpen(false); pendingAction.current=null; }} state={state} />}
    </div>
  );
}
