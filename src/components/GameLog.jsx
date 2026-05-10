import React, { useEffect, useRef } from 'react';

function LogEntry({ entry, idx }) {
  const isNew = idx >= 0;
  return (
    <div
      className={`log-entry ${entry.type} ${isNew?'fade-in':''}`}
      style={{ animationDelay:`${Math.min(idx*0.06,0.3)}s` }}
    >
      {entry.type === 'player' && <span style={{ color:'var(--text3)', marginRight:6 }}>›</span>}
      {entry.type === 'event'  && <span style={{ color:'var(--amber2)', marginRight:6 }}>⚑</span>}
      {entry.type === 'crisis' && <span style={{ color:'var(--red2)', marginRight:6 }}>!</span>}
      {entry.type === 'good'   && <span style={{ color:'var(--green2)', marginRight:6 }}>+</span>}
      {entry.text}
    </div>
  );
}

export default function GameLog({ entries, loading }) {
  const bottomRef = useRef(null);
  const prevLen   = useRef(0);

  useEffect(() => {
    if (bottomRef.current) bottomRef.current.scrollIntoView({ behavior:'smooth' });
  }, [entries, loading]);

  const newStart = entries.length - (entries.length - prevLen.current);
  prevLen.current = entries.length;

  return (
    <div style={{ flex:1, overflowY:'auto', padding:'16px 22px', minHeight:220, maxHeight:300 }}>
      {entries.length === 0 && !loading && (
        <p style={{ color:'var(--text3)', fontStyle:'italic', fontSize:'0.95rem' }}>
          The story begins...
        </p>
      )}
      {entries.map((e, i) => <LogEntry key={i} entry={e} idx={i >= newStart ? i - newStart : -1} />)}
      {loading && (
        <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 0', color:'var(--text3)', fontFamily:'var(--ff-mono)', fontSize:'0.75rem' }}>
          <div className="pulse" style={{ width:7, height:7, borderRadius:'50%', background:'var(--amber)', flexShrink:0 }} />
          Narrator is writing...
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}
