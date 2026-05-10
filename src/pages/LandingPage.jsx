import React, { useEffect, useState } from 'react';

// Animated typing effect for the tagline
function Typewriter({ lines, speed = 38 }) {
  const [displayed, setDisplayed] = useState('');
  const [lineIdx,   setLineIdx]   = useState(0);
  const [charIdx,   setCharIdx]   = useState(0);
  const [done,      setDone]      = useState(false);

  useEffect(() => {
    if (done) return;
    const current = lines[lineIdx];
    if (!current) { setDone(true); return; }

    if (charIdx < current.length) {
      const t = setTimeout(() => {
        setDisplayed(prev => prev + current[charIdx]);
        setCharIdx(c => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else if (lineIdx < lines.length - 1) {
      const t = setTimeout(() => {
        setDisplayed(prev => prev + '\n');
        setLineIdx(l => l + 1);
        setCharIdx(0);
      }, 600);
      return () => clearTimeout(t);
    } else {
      setDone(true);
    }
  }, [charIdx, lineIdx, lines, speed, done]);

  return (
    <pre style={{
      fontFamily: 'var(--ff-mono)',
      fontSize: 'clamp(0.78rem, 1.8vw, 0.92rem)',
      color: 'var(--text2)',
      lineHeight: 1.9,
      whiteSpace: 'pre-wrap',
      minHeight: '6.5em',
    }}>
      {displayed}
      {!done && <span style={{ animation: 'pulse 0.9s ease-in-out infinite', color: 'var(--amber)' }}>█</span>}
    </pre>
  );
}

// Pressure meter preview
function PressureMeter({ label, value, delay = 0 }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 200 + delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  const color = value > 60 ? 'var(--red2)' : value > 35 ? 'var(--amber)' : 'var(--green2)';

  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.7rem', color: 'var(--text3)' }}>{label}</span>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.7rem', color }}>{value}%</span>
      </div>
      <div style={{ height: 5, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 3,
          width: `${width}%`,
          background: color,
          transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }} />
      </div>
    </div>
  );
}

export default function LandingPage({ onStart }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      maxWidth: 740,
      margin: '0 auto',
      padding: '0 24px',
    }}>

      {/* Top bar */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px 0',
        borderBottom: '1px solid var(--border)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-8px)',
        transition: 'opacity 0.5s ease, transform 0.5s ease',
      }}>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          A family simulation
        </span>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--amber)', letterSpacing: '0.12em' }}>
          2026 — 2030
        </span>
      </div>

      {/* Hero title */}
      <div style={{
        padding: '52px 0 40px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: 'opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s',
      }}>
        {/* CTRL // ALT // Survive lockup */}
        <div style={{ marginBottom: 8 }}>
          <div style={{
            fontFamily: 'var(--ff-mono)',
            fontSize: 'clamp(2.4rem, 7vw, 4.2rem)',
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            color: 'var(--text)',
            display: 'flex',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: '0 2px',
          }}>
            <span style={{ color: 'var(--amber)' }}>CTRL</span>
            <span style={{ color: 'var(--text3)', margin: '0 4px' }}>//</span>
            <span style={{ color: 'var(--amber)' }}>ALT</span>
            <span style={{ color: 'var(--text3)', margin: '0 4px' }}>//</span>
            <span style={{ color: 'var(--text)', fontFamily: 'var(--ff-head)', fontWeight: 900, letterSpacing: '-0.02em' }}>Survive</span>
          </div>
        </div>

        {/* Subtitle rule */}
        <div style={{
          height: 2,
          background: `linear-gradient(90deg, var(--amber) 0%, var(--amber) 40%, transparent 100%)`,
          marginBottom: 28,
          maxWidth: 480,
        }} />

        {/* Typewriter premise */}
        <Typewriter
          lines={[
            'It is January 2026.',
            'Your family has a mortgage. Two car payments.',
            'Two jobs. Two kids in school.',
            'AGI just changed everything.',
            '',
            'Can you navigate the next five years?',
          ]}
          speed={32}
        />
      </div>

      {/* Two-column middle section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 24,
        marginBottom: 44,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: 'opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s',
      }}>

        {/* The family */}
        <div style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '18px 20px',
        }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--amber)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
            The Henderson Family
          </div>
          {[
            { name: 'Marcus', role: 'Water company · $80K', stress: 22 },
            { name: 'Dana',   role: 'Vice principal · $72K', stress: 18 },
            { name: 'Tyler',  role: 'Son · Age 16', stress: 14 },
            { name: 'Aiden',  role: 'Son · Age 13', stress: 10 },
          ].map((m, i) => (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <div>
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.78rem', color: 'var(--text)', fontWeight: 500 }}>{m.name}</span>
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)', marginLeft: 8 }}>{m.role}</span>
                </div>
              </div>
              <div style={{ height: 3, background: 'var(--bg3)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ height: '100%', background: 'var(--green2)', width: `${m.stress}%`, borderRadius: 2 }} />
              </div>
            </div>
          ))}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10, marginTop: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--ff-mono)', fontSize: '0.7rem' }}>
              <span style={{ color: 'var(--text3)' }}>Savings</span>
              <span style={{ color: 'var(--green2)' }}>$18,400</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--ff-mono)', fontSize: '0.7rem', marginTop: 4 }}>
              <span style={{ color: 'var(--text3)' }}>Monthly net</span>
              <span style={{ color: 'var(--amber)' }}>+$2,240/mo</span>
            </div>
          </div>
        </div>

        {/* World pressure preview */}
        <div style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '18px 20px',
        }}>
          <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--amber)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
            World Pressure — Year 1
          </div>
          <PressureMeter label="AGI disruption" value={12} delay={0} />
          <PressureMeter label="Resource scarcity" value={28} delay={100} />
          <PressureMeter label="Climate disruption" value={35} delay={200} />
          <PressureMeter label="Geopolitical war" value={22} delay={300} />
          <PressureMeter label="Governance shift" value={30} delay={400} />
          <PressureMeter label="Apocalyptic belief" value={15} delay={500} />
          <div style={{ marginTop: 12, fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)', fontStyle: 'italic', lineHeight: 1.5 }}>
            All meters rise every quarter.<br />Some faster than others.<br />None stop.
          </div>
        </div>
      </div>

      {/* What you decide */}
      <div style={{
        marginBottom: 44,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.7s ease 0.5s',
      }}>
        <div style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.6rem', color: 'var(--text3)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 16 }}>
          Twenty decisions. Five years. One outcome.
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { icon: '◈', label: 'Upskill before the layoff comes' },
            { icon: '◆', label: 'Build savings or pay down debt' },
            { icon: '⬡', label: 'Install solar before rates spike' },
            { icon: '◎', label: 'Prepare your kids for what\'s coming' },
            { icon: '◐', label: 'Resist AGI systems or comply' },
            { icon: '◌', label: 'Build community before you need it' },
          ].map((item, i) => (
            <div key={i} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '12px 14px',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
            }}>
              <span style={{ color: 'var(--amber)', fontSize: '0.9rem', flexShrink: 0, marginTop: 1 }}>{item.icon}</span>
              <span style={{ fontFamily: 'var(--ff-body)', fontSize: '0.83rem', color: 'var(--text2)', lineHeight: 1.4 }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingBottom: 60,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(10px)',
        transition: 'opacity 0.7s ease 0.6s, transform 0.7s ease 0.6s',
      }}>
        <button
          className="btn-primary"
          onClick={onStart}
          style={{ fontSize: '0.88rem', padding: '16px 52px', letterSpacing: '0.1em', marginBottom: 16 }}
        >
          CTRL + ENTER — Begin
        </button>
        <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '0.65rem', color: 'var(--text3)', letterSpacing: '0.08em' }}>
          FREE TO PLAY · NO ACCOUNT · SAVES IN BROWSER · 45–90 MIN
        </span>

        {/* Bottom quote */}
        <div style={{
          marginTop: 52,
          borderTop: '1px solid var(--border)',
          paddingTop: 28,
          width: '100%',
          textAlign: 'center',
        }}>
          <p style={{ fontFamily: 'var(--ff-head)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: 'var(--text3)', fontStyle: 'italic', lineHeight: 1.6, maxWidth: 500, margin: '0 auto' }}>
            "The question is not whether AGI is coming.<br />
            The question is whether your family is ready."
          </p>
        </div>
      </div>

    </div>
  );
}
