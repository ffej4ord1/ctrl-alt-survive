import React, { useState } from 'react';
import { getMonthlyExpenses, getMonthlyCashFlow } from '../lib/gameState';

const BUDGET_LINES = [
  // Income
  { key: 'marcusIncome',    label: 'Marcus take-home',   type: 'income',  editable: false },
  { key: 'danaIncome',      label: 'Dana take-home',     type: 'income',  editable: false },
  { key: 'incomeBoost',     label: 'Side income',        type: 'income',  editable: false },
  // Pre-tax deductions (shown separately)
  { key: 'marcusHealthIns', label: 'Health insurance',   type: 'deduct',  editable: true, min: 200,  max: 1800 },
  { key: 'marcus401k',      label: 'Marcus 401k',        type: 'deduct',  editable: true, min: 0,    max: 800  },
  { key: 'dana401k',        label: 'Dana 401k',          type: 'deduct',  editable: true, min: 0,    max: 800  },
  // Fixed expenses
  { key: 'mortgage',        label: 'Mortgage',           type: 'expense', editable: true, min: 0,    max: 6000 },
  { key: 'carLoans',        label: 'Car loans',          type: 'expense', editable: true, min: 0,    max: 2000 },
  { key: 'carInsurance',    label: 'Car insurance',      type: 'expense', editable: true, min: 80,   max: 600  },
  { key: 'homeInsurance',   label: 'Home insurance',     type: 'expense', editable: true, min: 0,    max: 500  },
  { key: 'utilities',       label: 'Electric',           type: 'expense', editable: true, min: 60,   max: 800  },
  { key: 'waterGarbage',    label: 'Water & garbage',    type: 'expense', editable: true, min: 40,   max: 300  },
  { key: 'gasFuel',         label: 'Gas & fuel',         type: 'expense', editable: true, min: 80,   max: 800  },
  { key: 'groceries',       label: 'Food & groceries',   type: 'expense', editable: true, min: 400,  max: 3000 },
  { key: 'vehicleMaint',    label: 'Vehicle maintenance',type: 'expense', editable: true, min: 0,    max: 500  },
  { key: 'clothing',        label: 'Clothing & shoes',   type: 'expense', editable: true, min: 0,    max: 600  },
  { key: 'personalCare',    label: 'Haircuts & personal', type: 'expense', editable: true, min: 0,   max: 300  },
  { key: 'lawnUpkeep',      label: 'Lawn & upkeep',      type: 'expense', editable: true, min: 0,   max: 600  },
];

function fmt$(n) {
  if (!n || n === 0) return '$0';
  return '$' + Math.abs(Math.round(n)).toLocaleString();
}

function BudgetRow({ line, state, editing, onEdit }) {
  const rawVal = state[line.key] ?? 0;
  const val = line.key === 'utilities'
    ? Math.round(rawVal + (state.utilityOffset || 0))
    : rawVal;

  const isIncome  = line.type === 'income';
  const isZero    = val === 0 && line.key !== 'mortgage';
  const eliminated = isZero && !isIncome && state.offGrid;
  const textColor = isIncome ? 'var(--green2)' : eliminated ? 'var(--text3)' : isZero ? 'var(--text3)' : 'var(--text2)';

  if (isZero && !isIncome && !state.offGrid) return null; // hide zero lines unless off-grid (show eliminations)
  if (isZero && state.offGrid && line.key === 'incomeBoost' && val === 0) return null; // still hide truly unused

  return (
    <div
      onClick={() => line.editable && onEdit(line)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '9px 0',
        borderBottom: '1px solid var(--border)',
        cursor: line.editable ? 'pointer' : 'default',
        transition: 'background 0.12s',
        borderRadius: 4,
        paddingLeft: 4, paddingRight: 4,
      }}
      onMouseEnter={e => { if (line.editable) e.currentTarget.style.background = 'var(--surface)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
          background: isIncome ? 'var(--green2)' : 'var(--amber)',
        }} />
        <span style={{ fontFamily: 'var(--ff-body)', fontSize: '0.95rem', color: 'var(--text2)' }}>
          {line.label}
        </span>
        {line.editable && (
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--text3)', letterSpacing: '0.06em' }}>
            edit
          </span>
        )}
      </div>
      <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.95rem', fontWeight: 500, color: textColor }}>
        {isIncome ? '+' : '-'}{fmt$(val)}/mo
      </span>
    </div>
  );
}

function EditModal({ line, state, onSave, onClose }) {
  const currentVal = line.key === 'utilities'
    ? Math.round((state[line.key] ?? 0) + (state.utilityOffset || 0))
    : (state[line.key] ?? 0);

  const [val, setVal] = useState(currentVal);

  function handleSave() {
    onSave(line.key, Math.round(val));
    onClose();
  }

  const diff = val - currentVal;
  const newCF = getMonthlyCashFlow(state) - diff;

  return (
    <div style={{
      position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.82)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 300, padding: 24, animation: 'fadeIn 0.2s ease',
    }}>
      <div className="card" style={{ maxWidth: 400, width: '100%' }}>
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--amber)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
          Edit Budget Line
        </div>
        <h3 style={{ fontFamily: 'var(--ff-head)', fontSize: '1.2rem', marginBottom: 20, color: 'var(--text)' }}>
          {line.label}
        </h3>

        {/* Slider */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontFamily: 'var(--ff-mono)', fontSize: '0.7rem', color: 'var(--text3)' }}>
            <span>${line.min}/mo</span>
            <span style={{ color: 'var(--amber)', fontSize: '1rem', fontWeight: 500 }}>${Math.round(val).toLocaleString()}/mo</span>
            <span>${line.max}/mo</span>
          </div>
          <input
            type="range"
            min={line.min} max={line.max} step={10} value={val}
            onChange={e => setVal(Number(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--amber)' }}
          />
        </div>

        {/* Or type directly */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: 'var(--text3)' }}>or type:</span>
          <input
            type="number"
            value={val}
            min={line.min} max={line.max}
            onChange={e => setVal(Math.min(line.max, Math.max(line.min, Number(e.target.value))))}
            style={{
              background: 'var(--surface)', border: '1px solid var(--border2)',
              borderRadius: 'var(--radius)', padding: '7px 12px',
              color: 'var(--text)', fontFamily: 'var(--ff-mono)', fontSize: '0.88rem',
              width: 110, outline: 'none',
            }}
          />
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: 'var(--text3)' }}>/month</span>
        </div>

        {/* Impact preview */}
        {diff !== 0 && (
          <div style={{
            background: diff > 0 ? 'var(--red-dim, #200a0a)' : 'var(--green-dim)',
            border: `1px solid ${diff > 0 ? 'var(--red2)' : 'var(--green2)'}`,
            borderRadius: 'var(--radius)', padding: '10px 14px', marginBottom: 18,
            fontFamily: 'var(--ff-mono)', fontSize: '0.78rem',
          }}>
            <div style={{ color: 'var(--text2)', marginBottom: 4 }}>Impact on cash flow:</div>
            <div style={{ color: diff > 0 ? 'var(--red2)' : 'var(--green2)', fontWeight: 500 }}>
              {diff > 0 ? '−' : '+'}${Math.abs(diff).toLocaleString()}/mo
            </div>
            <div style={{ color: 'var(--text3)', marginTop: 4 }}>
              New monthly net: <span style={{ color: newCF >= 0 ? 'var(--green2)' : 'var(--red2)' }}>
                {newCF >= 0 ? '+' : ''}${newCF.toLocaleString()}/mo
              </span>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-primary" onClick={handleSave} style={{ flex: 1, fontSize: '0.8rem', padding: '11px 0' }}>
            Save
          </button>
          <button className="btn-ghost" onClick={onClose} style={{ flex: 1, textAlign: 'center' }}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BudgetPanel({ state, onUpdateBudget, collapsed, onToggle, highlights = {} }) {
  const [editing, setEditing] = useState(null);

  const totalIncome   = (state.marcusIncome || 0) + (state.danaIncome || 0) + (state.incomeBoost || 0);
  const totalExpenses = getMonthlyExpenses(state);
  const cf            = getMonthlyCashFlow(state);
  const cfColor       = cf >= 0 ? 'var(--green2)' : 'var(--red2)';

  // Bar widths for expense chart
  const expenseLines = BUDGET_LINES.filter(l => l.type === 'expense' || l.type === 'deduct');
  const maxExpense   = Math.max(...expenseLines.map(l => {
    const v = state[l.key] ?? 0;
    return l.key === 'utilities' ? v + (state.utilityOffset || 0) : v;
  }));

  return (
    <div style={{ borderTop: '1px solid var(--border)', background: 'var(--bg2)' }}>

      {/* Toggle header */}
      <button
        onClick={onToggle}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '11px 22px', background: 'none', border: 'none', cursor: 'pointer',
          borderBottom: collapsed ? 'none' : '1px solid var(--border)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--amber)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Monthly Budget
          </span>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: cfColor, fontWeight: 500 }}>
            Net: {cf >= 0 ? '+' : ''}${cf.toLocaleString()}/mo
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)' }}>
            In: <span style={{ color: 'var(--green2)' }}>${totalIncome.toLocaleString()}</span>
            &nbsp;&nbsp;Out: <span style={{ color: 'var(--amber)' }}>${totalExpenses.toLocaleString()}</span>
          </span>
          <span style={{
            fontFamily: 'var(--ff-mono)', fontSize: '0.68rem',
            color: 'var(--text3)',
            background: 'var(--surface)',
            border: '1px solid var(--border2)',
            borderRadius: 4,
            padding: '2px 9px',
            letterSpacing: '0.04em',
          }}>
            {collapsed ? '▼ Budget' : '▲ Close'}
          </span>
        </div>
      </button>

      {!collapsed && (
        <div style={{ padding: '6px 22px 16px', animation: 'fadeIn 0.25s ease' }}>

          {/* Visual bar chart of expenses */}
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
              Expense breakdown — click any line to edit
            </div>
            {expenseLines.map(line => {
              const raw = state[line.key] ?? 0;
              const val = line.key === 'utilities'
                ? Math.round(raw + (state.utilityOffset || 0))
                : raw;
              if (val === 0) return null;
              const barPct = maxExpense > 0 ? (val / maxExpense) * 100 : 0;
              return (
                <div
                  key={line.key}
                  onClick={() => setEditing(line)}
                  style={{
                    marginBottom: 7, cursor: 'pointer',
                    background: highlights.budget && highlights.budget.includes(line.key) ? 'rgba(224,144,64,0.1)' : 'transparent',
                    borderRadius: 4,
                    outline: highlights.budget && highlights.budget.includes(line.key) ? '1px solid var(--amber)' : 'none',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.querySelector('.bar-fill').style.opacity = '0.8'}
                  onMouseLeave={e => e.currentTarget.querySelector('.bar-fill').style.opacity = '1'}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                    <span style={{ fontFamily: 'var(--ff-body)', fontSize: '0.85rem', color: 'var(--text2)' }}>{line.label}</span>
                    <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.82rem', color: 'var(--amber)', fontWeight: 500 }}>${val.toLocaleString()}/mo</span>
                  </div>
                  <div style={{ height: 6, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
                    <div
                      className="bar-fill"
                      style={{
                        height: '100%', borderRadius: 3,
                        width: `${barPct}%`,
                        background: line.key === 'mortgage' ? '#2E6AAA'
                                  : line.key === 'groceries' ? '#3A8B5C'
                                  : line.key === 'carLoans'  ? '#8B5CA0'
                                  : 'var(--amber)',
                        transition: 'width 0.5s ease, opacity 0.15s',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Income lines */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, marginBottom: 10 }}>
            <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 6 }}>Income</div>
            {BUDGET_LINES.filter(l => l.type === 'income' || l.type === 'deduct').map(line => {
              const val = state[line.key] ?? 0;
              if (val === 0) return null;
              return (
                <div key={line.key} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontFamily: 'var(--ff-body)', fontSize: '0.9rem', color: 'var(--text2)' }}>{line.label}</span>
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.9rem', color: 'var(--green2)', fontWeight: 500 }}>+${val.toLocaleString()}/mo</span>
                </div>
              );
            })}
          </div>

          {/* Net summary */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            padding: '10px 0 0',
            borderTop: '2px solid var(--border2)',
          }}>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: 'var(--text2)', letterSpacing: '0.06em' }}>
              MONTHLY NET CASH FLOW
            </span>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '1.15rem', fontWeight: 500, color: cfColor }}>
              {cf >= 0 ? '+' : ''}${cf.toLocaleString()}/mo
            </span>
          </div>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.68rem', color: 'var(--text3)', marginTop: 4 }}>
            × 3 months = {cf >= 0 ? '+' : ''}${(cf * 3).toLocaleString()} added to savings each quarter
          </div>

        </div>
      )}

      {/* Edit modal */}
      {editing && (
        <EditModal
          line={editing}
          state={state}
          onSave={(key, newVal) => {
            onUpdateBudget(key, newVal);
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  );
}
