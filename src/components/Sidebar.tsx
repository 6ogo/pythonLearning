'use client';

import { Module } from '@/data/types';
import { PHASES } from '@/data/phases';
import ProgressBar from './ProgressBar';
import ModuleButton from './ModuleButton';
import PathSwitcher from './PathSwitcher';

interface Props {
  modules: Module[];
  activeModuleId: string;
  completedModules: Record<string, boolean>;
  activePath: string;
  onSelectModule: (id: string) => void;
  onSwitchPath: (pathId: string, firstModuleId: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({ modules, activeModuleId, completedModules, activePath, onSelectModule, onSwitchPath, mobileOpen, onCloseMobile }: Props) {
  const completedCount = modules.filter(m => completedModules[m.id]).length;
  const phases = PHASES.filter(phase => modules.some(m => m.phase === phase.key));

  return (
    <>
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 40 }}
        />
      )}
      <div
        style={{
          width: 290, flexShrink: 0, background: '#0f0f23', borderRight: '1px solid #1e1e3a',
          display: 'flex', flexDirection: 'column', height: '100vh',
          position: mobileOpen ? 'fixed' : undefined,
          left: mobileOpen ? 0 : undefined,
          top: mobileOpen ? 0 : undefined,
          zIndex: mobileOpen ? 50 : undefined,
        }}
      >
        <div style={{ padding: '20px 16px 12px', borderBottom: '1px solid #1e1e3a' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 26 }}>{'\uD83D\uDC0D'}</span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Python Mastery</div>
              <div style={{ fontSize: 11, color: '#64748b' }}>Choose Your Path</div>
            </div>
            {mobileOpen && (
              <button
                onClick={onCloseMobile}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#64748b', fontSize: 20, cursor: 'pointer' }}
              >
                {'\u2715'}
              </button>
            )}
          </div>
          <ProgressBar completed={completedCount} total={modules.length} />
        </div>

        <PathSwitcher activePath={activePath} onSwitch={onSwitchPath} />

        <div style={{ flex: 1, overflow: 'auto', padding: '6px 8px' }}>
          {phases.map(phase => {
            const phaseModules = modules.filter(m => m.phase === phase.key);
            if (phaseModules.length === 0) return null;
            return (
              <div key={phase.key} style={{ marginBottom: 6 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: phase.color, textTransform: 'uppercase', letterSpacing: 1.5, padding: '8px 10px 4px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: phase.color }} />
                  {phase.label}
                </div>
                {phaseModules.map((m, i) => (
                  <ModuleButton
                    key={m.id}
                    id={m.id}
                    numericLabel={modules.indexOf(m) + 1}
                    title={m.title}
                    isActive={activeModuleId === m.id}
                    isCompleted={!!completedModules[m.id]}
                    phaseColor={phase.color}
                    onClick={() => { onSelectModule(m.id); onCloseMobile(); }}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
