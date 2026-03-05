'use client';

export default function ProgressBar({ completed, total }: { completed: number; total: number }) {
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginBottom: 4 }}>
        <span>{completed}/{total} complete</span>
        <span>{pct}%</span>
      </div>
      <div style={{ height: 4, background: '#1e1e3a', borderRadius: 2, overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #06b6d4, #22c55e, #f59e0b, #8b5cf6)',
            borderRadius: 2,
            transition: 'width 0.4s',
          }}
        />
      </div>
    </div>
  );
}
