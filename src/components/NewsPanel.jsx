import React, { useState } from 'react';
import { getNewsForTurn, NEWS_CATEGORIES, DISCLAIMER } from '../lib/newsLibrary';

const PRESSURE_LABELS = {
  agiDisruption:    'AI/AGI',
  resourceScarcity: 'Resources',
  climateDisruption:'Climate',
  geopoliticalWar:  'War',
  governanceShift:  'Governance',
  religiousRadical: 'Religious',
  apocalypticBelief:'Apocalyptic',
};

const FAMILY_LABELS = {
  savings:           'Savings',
  familyStress:      'Family stress',
  marcusJobSecurity: "Marcus job",
  danaJobSecurity:   "Dana job",
  homeValue:         'Home value',
  homeInsurance:     'Home insurance',
  gasFuel:           'Gas costs',
  utilities:         'Utilities',
  waterGarbage:      'Water bill',
  stabilityScore:    'Stability score',
  tylerStress:       'Tyler',
  marcusStress:      'Marcus',
  danaStress:        'Dana',
};

function EffectTag({ label, value, isPositive }) {
  const color = isPositive ? 'var(--green2)' : 'var(--red2)';
  return (
    <span style={{
      fontFamily: 'var(--ff-mono)', fontSize: '0.6rem',
      color, border: `1px solid ${color}`,
      borderRadius: 8, padding: '1px 7px',
      background: isPositive ? '#0a1f12' : '#1f0a0a',
    }}>
      {isPositive ? '+' : ''}{value > 0 ? '+' : ''}{typeof value === 'number' ? value : ''} {label}
    </span>
  );
}

function NewsCard({ article, isOpen, onToggle }) {
  const cat = NEWS_CATEGORIES[article.category] || NEWS_CATEGORIES.tech;
  const hasPressure = article.pressureEffects && Object.keys(article.pressureEffects).length > 0;
  const hasFamily   = article.familyEffects   && Object.keys(article.familyEffects).length > 0;

  return (
    <div style={{
      border: `1px solid ${isOpen ? cat.color : 'var(--border)'}`,
      borderLeft: `3px solid ${cat.color}`,
      borderRadius: 'var(--radius)',
      background: isOpen ? 'var(--bg3)' : 'var(--surface)',
      overflow: 'hidden', transition: 'all 0.18s ease',
    }}>
      {/* Header */}
      <button
        onClick={onToggle}
        style={{
          width: '100%', background: 'none', border: 'none',
          padding: '11px 14px', cursor: 'pointer',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10,
          textAlign: 'left',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5, flexWrap: 'wrap' }}>
            {/* Real / Fictional badge */}
            <span style={{
              fontFamily: 'var(--ff-mono)', fontSize: '0.55rem', letterSpacing: '0.08em',
              textTransform: 'uppercase', padding: '1px 7px', borderRadius: 8,
              background: article.isReal ? '#0a1a2a' : '#1a0a1a',
              border: `1px solid ${article.isReal ? '#2E6AAA' : '#8B5CA0'}`,
              color: article.isReal ? '#6aaddd' : '#bb88ee',
            }}>
              {article.isReal ? 'Real reporting' : 'Fictional'}
            </span>
            {/* Category */}
            <span style={{
              fontFamily: 'var(--ff-mono)', fontSize: '0.58rem',
              color: cat.color, letterSpacing: '0.08em', textTransform: 'uppercase',
            }}>
              {cat.label}
            </span>
          </div>
          <div style={{
            fontFamily: 'var(--ff-body)', fontSize: '0.9rem',
            color: isOpen ? 'var(--text)' : 'var(--text2)',
            lineHeight: 1.45, fontWeight: isOpen ? 600 : 400,
          }}>
            {article.headline}
          </div>
        </div>
        <span style={{
          fontFamily: 'var(--ff-mono)', fontSize: '0.68rem', color: isOpen ? cat.color : 'var(--text3)',
          flexShrink: 0, marginTop: 2, display: 'inline-block',
          transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>▼</span>
      </button>

      {/* Full article */}
      {isOpen && (
        <div style={{
          borderTop: `1px solid ${cat.color}33`,
          padding: '12px 16px 14px', animation: 'fadeIn 0.2s ease',
        }}>
          {/* Source attribution */}
          {article.source && (
            <div style={{
              fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)',
              marginBottom: 12, fontStyle: 'italic',
            }}>
              Source: {article.source}
            </div>
          )}

          {/* Body paragraphs */}
          {(Array.isArray(article.body) ? article.body : [article.body]).map((para, i, arr) => (
            <p key={i} style={{
              fontFamily: 'var(--ff-body)', fontSize: '0.9rem',
              color: i === arr.length - 1 ? 'var(--text3)' : 'var(--text2)',
              lineHeight: 1.75,
              marginBottom: i < arr.length - 1 ? 14 : 0,
              fontStyle: i === arr.length - 1 ? 'italic' : 'normal',
            }}>
              {para}
            </p>
          ))}

          {/* Effects on world pressures */}
          {hasPressure && (
            <div style={{ marginTop: 14, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
                World pressure effects
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {Object.entries(article.pressureEffects).map(([key, val]) => (
                  val !== 0 && PRESSURE_LABELS[key] && (
                    <EffectTag key={key} label={PRESSURE_LABELS[key]} value={val} isPositive={val < 0} />
                  )
                ))}
              </div>
            </div>
          )}

          {/* Effects on family finances/stress */}
          {hasFamily && Object.values(article.familyEffects).some(v => v !== 0) && (
            <div style={{ marginTop: 10 }}>
              <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
                Family impact
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {Object.entries(article.familyEffects).map(([key, val]) => {
                  if (val === 0 || !FAMILY_LABELS[key]) return null;
                  // For costs (homeInsurance, gasFuel, utilities) higher = bad
                  const costKeys = ['homeInsurance','gasFuel','utilities','waterGarbage','familyStress','tylerStress','marcusStress','danaStress'];
                  const isPositive = costKeys.includes(key) ? val < 0 : val > 0;
                  return <EffectTag key={key} label={FAMILY_LABELS[key]} value={val} isPositive={isPositive} />;
                })}
              </div>
            </div>
          )}

          {/* Disclaimer */}
          {article.disclaimer && (
            <div style={{
              marginTop: 12, padding: '8px 12px',
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)',
              lineHeight: 1.5,
            }}>
              {DISCLAIMER}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CategoryGroup({ catKey, articles, openArticle, onToggleArticle }) {
  const [groupOpen, setGroupOpen] = useState(false);
  const cat = NEWS_CATEGORIES[catKey];
  const hasArticles = articles.length > 0;
  const realCount   = articles.filter(a => a.isReal).length;

  return (
    <div style={{
      border: `1px solid ${groupOpen ? cat.color : 'var(--border)'}`,
      borderLeft: `3px solid ${hasArticles ? cat.color : 'var(--border)'}`,
      borderRadius: 'var(--radius)',
      background: groupOpen ? `${cat.color}0a` : 'var(--surface)',
      opacity: hasArticles ? 1 : 0.4,
      overflow: 'hidden', transition: 'all 0.18s ease',
    }}>
      <button
        onClick={() => hasArticles && setGroupOpen(o => !o)}
        disabled={!hasArticles}
        style={{
          width: '100%', background: 'none', border: 'none',
          padding: '11px 14px', cursor: hasArticles ? 'pointer' : 'not-allowed',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          textAlign: 'left',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: '1rem', lineHeight: 1 }}>{cat.icon}</span>
          <div>
            <div style={{
              fontFamily: 'var(--ff-mono)', fontSize: '0.78rem', fontWeight: 500,
              color: hasArticles ? cat.color : 'var(--text3)', letterSpacing: '0.04em',
            }}>
              {cat.label}
            </div>
            <div style={{ fontFamily: 'var(--ff-body)', fontSize: '0.72rem', color: 'var(--text3)', marginTop: 1 }}>
              {hasArticles
                ? `${articles.length} stor${articles.length === 1 ? 'y' : 'ies'}${realCount > 0 ? ` — ${realCount} from real reporting` : ''}`
                : 'No stories this quarter'}
            </div>
          </div>
        </div>
        {hasArticles && (
          <span style={{
            fontFamily: 'var(--ff-mono)', fontSize: '0.7rem',
            color: groupOpen ? cat.color : 'var(--text3)',
            display: 'inline-block', transition: 'transform 0.2s',
            transform: groupOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}>▼</span>
        )}
      </button>

      {groupOpen && hasArticles && (
        <div style={{
          borderTop: `1px solid ${cat.color}33`,
          padding: '10px 12px 12px',
          display: 'flex', flexDirection: 'column', gap: 8,
          animation: 'fadeIn 0.2s ease',
        }}>
          {articles.map(article => (
            <NewsCard
              key={article.id}
              article={article}
              isOpen={openArticle === article.id}
              onToggle={() => onToggleArticle(article.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function NewsPanel({ state, aiHeadline, onArticleRead }) {
  const [openArticle, setOpenArticle] = useState(null);
  const [readArticles, setReadArticles] = React.useState(new Set());
  const scripted = getNewsForTurn(state.year || 1, state.quarter || 1);

  const byCategory = { world: [], national: [], local: [], tech: [] };
  scripted.forEach(a => { if (byCategory[a.category]) byCategory[a.category].push(a); });

  if (aiHeadline && byCategory.tech.length === 0) {
    byCategory.tech.push({
      id: 'ai_generated', category: 'tech', isReal: false,
      headline: aiHeadline,
      body: ['This story is developing.'],
      pressureEffects: {}, familyEffects: {},
      disclaimer: true,
    });
  }

  return (
    <div style={{ margin: '10px 22px 0', display: 'flex', flexDirection: 'column', gap: 7 }}>
      <div style={{
        fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)',
        letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 2,
      }}>
        This Quarter's News of Primary Interest
      </div>
      {Object.entries(byCategory).map(([catKey, articles]) => (
        <CategoryGroup
          key={catKey}
          catKey={catKey}
          articles={articles}
          openArticle={openArticle}
          onToggleArticle={id => setOpenArticle(prev => prev === id ? null : id)}
        />
      ))}
    </div>
  );
}
