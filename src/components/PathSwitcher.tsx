'use client';

import { PATHS } from '@/data/paths';

interface Props {
  activePath: string;
  onSwitch: (pathId: string, firstModuleId: string) => void;
}

export default function PathSwitcher({ activePath, onSwitch }: Props) {
  const current = PATHS.find(p => p.id === activePath);
  return (
    <div style={{ padding: '8px 12px', borderBottom: '1px solid #1e1e3a' }}>
      <select
        value={activePath}
        onChange={e => {
          const path = PATHS.find(p => p.id === e.target.value);
          if (path) onSwitch(path.id, path.moduleIds[0]);
        }}
        style={{
          width: '100%', padding: '6px 8px', background: '#1a1a2e',
          color: current?.color || '#e2e8f0', border: `1px solid ${current?.color || '#2a2a4a'}44`,
          borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: 'pointer',
          fontFamily: 'inherit',
        }}
      >
        {PATHS.map(p => (
          <option key={p.id} value={p.id} style={{ background: '#0f0f23', color: '#e2e8f0' }}>
            {p.icon} {p.title}
          </option>
        ))}
      </select>
    </div>
  );
}
