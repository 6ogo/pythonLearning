'use client';

import { useState } from 'react';
import { Exercise } from '@/data/types';

export default function ExerciseCard({ exercise, index }: { exercise: Exercise; index: number }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ marginBottom: 14, borderRadius: 8, border: '1px solid #1e1e3a', overflow: 'hidden' }}>
      <div style={{ display: 'flex', gap: 12, padding: '12px 14px', background: '#0a0a1a', alignItems: 'flex-start' }}>
        <span style={{ color: '#6366f1', fontWeight: 700, fontSize: 14, fontFamily: 'monospace', flexShrink: 0 }}>#{index + 1}</span>
        <div style={{ flex: 1 }}>
          <span style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.5 }}>{exercise.prompt}</span>
          <div style={{ marginTop: 8 }}>
            <button
              onClick={() => setShow(!show)}
              style={{
                background: show ? '#6366f122' : '#1e1e3a', color: show ? '#a5b4fc' : '#64748b',
                border: show ? '1px solid #6366f144' : '1px solid #2a2a4a', borderRadius: 6,
                padding: '4px 14px', fontSize: 12, cursor: 'pointer', fontFamily: 'monospace', transition: 'all 0.2s',
              }}
            >
              {show ? 'Hide Solution \u2191' : 'Show Solution \u2193'}
            </button>
          </div>
        </div>
      </div>
      {show && (
        <div style={{ borderTop: '1px solid #6366f133', background: '#0d1117' }}>
          <div style={{ padding: '6px 14px 2px', color: '#6366f1', fontSize: 10, fontWeight: 700, fontFamily: 'monospace', letterSpacing: 1, textTransform: 'uppercase' }}>Solution</div>
          <pre style={{ color: '#e6edf3', padding: '4px 14px 14px', margin: 0, fontSize: 12.5, lineHeight: 1.55, overflowX: 'auto', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>{exercise.solution}</pre>
          {exercise.explanation && (
            <div style={{ padding: '8px 14px 14px', borderTop: '1px solid #21262d' }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: '#f59e0b', fontFamily: 'monospace', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 }}>Why This Works</div>
              <p style={{ color: '#94a3b8', fontSize: 12.5, lineHeight: 1.6, margin: 0 }}>{exercise.explanation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
