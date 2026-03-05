'use client';

import { useState } from 'react';
import { CodeExample } from '@/data/types';

export default function CodeBlock({ example }: { example: CodeExample }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ background: '#0d1117', borderRadius: 12, overflow: 'hidden', border: '1px solid #21262d' }}>
      <div style={{ padding: '12px 16px', background: '#161b22', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #21262d' }}>
        <span style={{ color: '#7ee787', fontFamily: 'monospace', fontSize: 13, fontWeight: 600 }}>{example.title}</span>
        <button
          onClick={() => setShow(!show)}
          style={{ background: show ? '#238636' : '#21262d', color: '#e6edf3', border: '1px solid #30363d', borderRadius: 6, padding: '4px 12px', fontSize: 12, cursor: 'pointer', fontFamily: 'monospace' }}
        >
          {show ? 'Hide Output \u2191' : 'Run \u25B6'}
        </button>
      </div>
      <p style={{ color: '#8b949e', fontSize: 13, padding: '8px 16px 0', margin: 0 }}>{example.description}</p>
      <pre style={{ color: '#e6edf3', padding: 16, margin: 0, fontSize: 13, lineHeight: 1.6, overflowX: 'auto', fontFamily: 'monospace' }}>{example.code}</pre>
      {show && (
        <div style={{ borderTop: '1px solid #238636', background: '#0b1215' }}>
          <div style={{ padding: '8px 16px 4px', color: '#238636', fontSize: 11, fontFamily: 'monospace', fontWeight: 600 }}>OUTPUT</div>
          <pre style={{ color: '#7ee787', padding: '4px 16px 16px', margin: 0, fontSize: 13, lineHeight: 1.5, fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>{example.output}</pre>
        </div>
      )}
    </div>
  );
}
