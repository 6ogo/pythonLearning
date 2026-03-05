'use client';

import { PathDefinition } from '@/data/types';

interface Props {
  path: PathDefinition;
  completedCount: number;
  onClick: () => void;
}

export default function PathCard({ path, completedCount, onClick }: Props) {
  const total = path.moduleIds.length;
  const pct = total > 0 ? Math.round((completedCount / total) * 100) : 0;
  return (
    <button
      onClick={onClick}
      style={{
        background: '#0f0f23', border: `1px solid ${path.color}33`, borderRadius: 16,
        padding: '28px 24px', cursor: 'pointer', textAlign: 'left',
        transition: 'all 0.2s', display: 'flex', flexDirection: 'column', gap: 12,
        position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = path.color; e.currentTarget.style.transform = 'translateY(-2px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = `${path.color}33`; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <div style={{ fontSize: 36 }}>{path.icon}</div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 2 }}>{path.title}</div>
        <div style={{ fontSize: 12, color: path.color, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{path.subtitle}</div>
      </div>
      <p style={{ fontSize: 13, color: '#94a3b8', lineHeight: 1.5, margin: 0 }}>{path.description}</p>
      <div style={{ marginTop: 'auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#64748b', marginBottom: 4 }}>
          <span>{total} modules</span>
          {completedCount > 0 && <span>{pct}% complete</span>}
        </div>
        <div style={{ height: 3, background: '#1e1e3a', borderRadius: 2, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${pct}%`, background: path.color, borderRadius: 2, transition: 'width 0.4s' }} />
        </div>
      </div>
    </button>
  );
}
