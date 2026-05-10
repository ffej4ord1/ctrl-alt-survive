import React, { useState } from 'react';

const SECTION_STYLES = {
  realStory: {
    label: 'Real World',
    icon: '📰',
    color: '#2E6AAA',
    badge: 'Live reporting',
    badgeColor: '#6aaddd',
    badgeBg: '#0a1a2a',
  },
  outrageousClaim: {
    label: 'Official Claim vs Reality',
    icon: '⚡',
    color: '#8B5CA0',
    badge: 'Credibility gap',
    badgeColor: '#bb88ee',
    badgeBg: '#1a0a2a',
  },
  winterSpringsFiction: {
    label: 'Local — Winter Springs',
    icon: '📍',
    color: '#3A8B5C',
    badge: 'Fictional',
    badgeColor: '#88ddaa',
    badgeBg: '#0a1a10',
  },
  forwardProjection: {
    label: 'Near-Future Projection',
    icon: '◈',
    color: '#D4843A',
    badge: 'Extrapolated',
    badgeColor: '#e8aa70',
    badgeBg: '#1a1006',
  },
};

function NewsSection({ sectionKey, data, isOpen, onToggle }) {
  const style = SECTION_STYLES[sectionKey];
  if (!data || !style) return null;

  const headline = data.headline || data.claim || '';

  return (
    <div style={{
      border: `1px solid ${isOpen ? style.color : 'var(--border)'}`,
      borderLeft: `3px solid ${style.color}`,
      borderRadius: 'var(--radius)',
      background: isOpen ? `${style.color}0e` : 'var(--surface)',
      overflow: 'hidden', transition: 'all 0.18s ease',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', background: 'none', border: 'none',
          padding: '11px 14px', cursor: 'pointer',
          display: 'flex', alignItems: 'flex-start',
          justifyContent: 'space-between', gap: 10, textAlign: 'left',
        }}
      >
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 5, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.85rem' }}>{style.icon}</span>
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: style.color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {style.label}
            </span>
            <span style={{
              fontFamily: 'var(--ff-mono)', fontSize: '0.55rem',
              color: style.badgeColor, background: style.badgeBg,
              border: `1px solid ${style.badgeColor}`, borderRadius: 8, padding: '1px 6px',
            }}>
              {style.badge}
            </span>
          </div>
          <div style={{
            fontFamily: 'var(--ff-body)', fontSize: '0.9rem',
            color: isOpen ? 'var(--text)' : 'var(--text2)',
            lineHeight: 1.45, fontWeight: isOpen ? 600 : 400,
          }}>
            {headline}
          </div>
        </div>
        <span style={{
          fontFamily: 'var(--ff-mono)', fontSize: '0.68rem',
          color: isOpen ? style.color : 'var(--text3)',
          flexShrink: 0, marginTop: 2,
          display: 'inline-block', transition: 'transform 0.2s',
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
        }}>▼</span>
      </button>

      {isOpen && (
        <div style={{
          borderTop: `1px solid ${style.color}33`,
          padding: '12px 16px 14px',
          animation: 'fadeIn 0.2s ease',
        }}>

          {/* Real story */}
          {sectionKey === 'realStory' && (
            <>
              {data.source && (
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.62rem', color: 'var(--text3)', marginBottom: 10, fontStyle: 'italic' }}>
                  Source: {data.source}
                </div>
              )}
              <p style={{ fontSize: '0.9rem', color: 'var(--text2)', lineHeight: 1.75, marginBottom: 12 }}>
                {data.summary}
              </p>
              {data.familyImpact && (
                <div style={{ background: '#0a1220', border: '1px solid #2E6AAA44', borderLeft: '3px solid #2E6AAA', borderRadius: 6, padding: '9px 13px' }}>
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: '#6aaddd', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Henderson family</div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6, fontStyle: 'italic' }}>{data.familyImpact}</p>
                </div>
              )}
            </>
          )}

          {/* Outrageous claim */}
          {sectionKey === 'outrageousClaim' && (
            <>
              <div style={{ background: '#1a0a2a', border: '1px solid #8B5CA044', borderRadius: 8, padding: '10px 14px', marginBottom: 12 }}>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: '#bb88ee', marginBottom: 5, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {data.speaker}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text)', lineHeight: 1.6, fontStyle: 'italic' }}>
                  "{data.claim}"
                </p>
              </div>
              <div style={{ background: '#0a1a10', border: '1px solid #3A8B5C44', borderRadius: 8, padding: '10px 14px', marginBottom: 10 }}>
                <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--green2)', marginBottom: 5, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Game reality
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text2)', lineHeight: 1.6 }}>{data.reality}</p>
              </div>
              {data.credibilityGap && (
                <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: 'var(--text3)', fontStyle: 'italic', lineHeight: 1.55 }}>
                  {data.credibilityGap}
                </p>
              )}
            </>
          )}

          {/* Winter Springs fiction */}
          {sectionKey === 'winterSpringsFiction' && (
            <>
              <p style={{ fontSize: '0.9rem', color: 'var(--text2)', lineHeight: 1.75, marginBottom: 12 }}>
                {data.body}
              </p>
              {data.familyImpact && (
                <div style={{ background: '#061a0c', border: '1px solid #3A8B5C44', borderLeft: '3px solid #3A8B5C', borderRadius: 6, padding: '9px 13px' }}>
                  <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--green2)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>Henderson family</div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text)', lineHeight: 1.6, fontStyle: 'italic' }}>{data.familyImpact}</p>
                </div>
              )}
            </>
          )}

          {/* Forward projection */}
          {sectionKey === 'forwardProjection' && (
            <p style={{ fontSize: '0.9rem', color: 'var(--text2)', lineHeight: 1.75 }}>
              {data.body}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function LivingNewspaper({ newspaper, loading, quarterLabel }) {
  const [openSection, setOpenSection] = useState(null);

  function toggle(key) {
    setOpenSection(prev => prev === key ? null : key);
  }

  return (
    <div style={{ margin: '10px 22px 0' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--text3)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          The Living Newspaper — {quarterLabel}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {loading && (
            <>
              <div className="pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--amber)' }} />
              <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--amber)' }}>
                Searching live news...
              </span>
            </>
          )}
          {!loading && newspaper && (
            <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.58rem', color: 'var(--green2)' }}>
              ◆ Live + fictional
            </span>
          )}
        </div>
      </div>

      {/* Four sections */}
      {loading ? (
        <div style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[1,2,3,4].map(i => (
            <div key={i} style={{ height: 52, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', animation: 'pulse 1.2s ease-in-out infinite', animationDelay: `${i*0.15}s` }} />
          ))}
        </div>
      ) : newspaper ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {['realStory','outrageousClaim','winterSpringsFiction','forwardProjection'].map(key => (
            <NewsSection
              key={key}
              sectionKey={key}
              data={newspaper[key]}
              isOpen={openSection === key}
              onToggle={() => toggle(key)}
            />
          ))}
        </div>
      ) : (
        <div style={{ padding: '16px 0', fontFamily: 'var(--ff-mono)', fontSize: '0.72rem', color: 'var(--text3)', fontStyle: 'italic' }}>
          News will appear after the first quarter resolves.
        </div>
      )}
    </div>
  );
}
