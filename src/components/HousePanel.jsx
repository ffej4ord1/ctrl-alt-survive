import React from 'react';
import { getHomeEquity, getHomeValueTrend } from '../lib/gameState';

function fmt$(n) {
  if (n === undefined || n === null || isNaN(n)) return '$—';
  return '$' + Math.round(n).toLocaleString();
}

export default function HousePanel({ state }) {
  if (state.noMortgage || state.offGrid) return null;

  // Safe defaults — handles old saved games missing these fields
  const homeValue       = state.homeValue       || 285000;
  const mortgageBalance = state.mortgageBalance || 187000;
  const homePurchase    = state.homePurchasePrice|| 285000;

  const safeState = { ...state, homeValue, mortgageBalance, homePurchasePrice: homePurchase };

  const equity    = getHomeEquity(safeState);
  const trend     = getHomeValueTrend(safeState);
  const ltvRatio  = Math.round((mortgageBalance / homeValue) * 100);
  const equityPct = Math.round((equity / homeValue) * 100);
  const valueDiff = homeValue - homePurchase;

  return (
    <div style={{
      padding: '10px 22px 12px',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg2)',
    }}>
      <div style={{
        fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)',
        letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8,
      }}>
        Home Equity — 2004 Construction
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>

        {/* Market value */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Market value</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.95rem', fontWeight: 500, color: 'var(--text)' }}>{fmt$(homeValue)}</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: trend.color, marginTop: 3 }}>
            {valueDiff >= 0 ? '+' : ''}{fmt$(valueDiff)} vs purchase
          </div>
        </div>

        {/* Mortgage owed */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Mortgage owed</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.95rem', fontWeight: 500, color: 'var(--amber)' }}>{fmt$(mortgageBalance)}</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)', marginTop: 3 }}>
            {isNaN(ltvRatio) ? '—' : ltvRatio}% LTV
          </div>
        </div>

        {/* Equity */}
        <div style={{ background: 'var(--surface)', border: `1px solid ${equity > 50000 ? 'var(--green2)' : 'var(--border)'}`, borderRadius: 'var(--radius)', padding: '9px 12px' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Equity</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.95rem', fontWeight: 500, color: equity > 40000 ? 'var(--green2)' : equity > 10000 ? 'var(--amber)' : 'var(--red2)' }}>
            {fmt$(equity)}
          </div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)', marginTop: 3 }}>
            {isNaN(equityPct) ? '—' : equityPct}% owned
          </div>
        </div>

        {/* Market trend */}
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px' }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Market trend</div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.88rem', fontWeight: 500, color: trend.color }}>{trend.label}</div>
          <div style={{ height: 4, background: 'var(--bg3)', borderRadius: 2, marginTop: 6, overflow: 'hidden' }}>
            <div style={{ height: '100%', borderRadius: 2, width: `${isNaN(equityPct) ? 0 : equityPct}%`, background: trend.color, transition: 'width 0.7s ease' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
