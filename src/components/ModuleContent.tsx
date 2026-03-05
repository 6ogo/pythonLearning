'use client';

import { useRef, useEffect } from 'react';
import { Module } from '@/data/types';
import { PHASES } from '@/data/phases';
import CodeBlock from './CodeBlock';
import ResourceCard from './ResourceCard';
import ExerciseCard from './ExerciseCard';

interface Props {
  module: Module;
  modules: Module[];
  activeTab: 'code' | 'resources' | 'exercises';
  isCompleted: boolean;
  onTabChange: (tab: 'code' | 'resources' | 'exercises') => void;
  onToggleComplete: () => void;
  onNextModule: () => void;
  hasNext: boolean;
  onOpenMobileSidebar: () => void;
}

export default function ModuleContent({ module: mod, modules, activeTab, isCompleted, onTabChange, onToggleComplete, onNextModule, hasNext, onOpenMobileSidebar }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const phase = PHASES.find(p => p.key === mod.phase);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [mod.id]);

  return (
    <div ref={ref} style={{ flex: 1, overflow: 'auto', padding: '28px 36px 60px' }}>
      <button
        onClick={onOpenMobileSidebar}
        style={{
          display: 'none', background: '#1e1e3a', border: '1px solid #2a2a4a',
          borderRadius: 8, padding: '8px 14px', color: '#e2e8f0', fontSize: 13,
          cursor: 'pointer', marginBottom: 16, fontFamily: 'inherit',
        }}
        className="mobile-menu-btn"
      >
        {'\u2630'} Menu
      </button>

      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 8px', borderRadius: 4, background: (phase?.color || '#6366f1') + '22', color: phase?.color || '#6366f1', textTransform: 'uppercase', letterSpacing: 1 }}>{mod.phase}</span>
          <span style={{ fontSize: 11, color: '#64748b' }}>{'\u00B7'} {mod.difficulty} {'\u00B7'} {mod.estimatedTime}</span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#fff', margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span>{mod.icon}</span> {mod.title}
        </h1>
        <p style={{ fontSize: 14, color: '#94a3b8', lineHeight: 1.6, margin: 0, maxWidth: 680 }}>{mod.summary}</p>
      </div>

      {mod.deepExplanation && (
        <div style={{ background: '#111128', border: '1px solid #1e1e3a', borderRadius: 10, padding: '14px 18px', marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#06b6d4', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Deep Dive</div>
          <p style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.7, margin: 0, fontFamily: 'inherit' }}>{mod.deepExplanation}</p>
        </div>
      )}

      <div style={{ background: '#111128', border: '1px solid #1e1e3a', borderRadius: 10, padding: '14px 18px', marginBottom: 20 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Key Takeaways</div>
        {mod.keyTakeaways.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 5, fontSize: 13, color: '#cbd5e1' }}>
            <span style={{ color: '#22c55e', flexShrink: 0 }}>{'\u2192'}</span>
            <span style={{ fontFamily: 'monospace', fontSize: 12.5 }}>{t}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 4, marginBottom: 18, borderBottom: '1px solid #1e1e3a' }}>
        {([
          { key: 'code' as const, label: 'Code Example' },
          { key: 'resources' as const, label: `Resources (${mod.resources.length})` },
          { key: 'exercises' as const, label: `Exercises (${mod.exercises.length})` },
        ]).map(t => (
          <button
            key={t.key}
            onClick={() => onTabChange(t.key)}
            style={{
              padding: '7px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer',
              background: 'transparent', border: 'none',
              borderBottom: activeTab === t.key ? '2px solid #6366f1' : '2px solid transparent',
              color: activeTab === t.key ? '#fff' : '#64748b', fontFamily: 'inherit',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'code' && <CodeBlock example={mod.codeExample} />}
      {activeTab === 'resources' && (
        <div style={{ display: 'grid', gap: 8, maxWidth: 580 }}>
          {mod.resources.map((r, i) => <ResourceCard key={i} resource={r} />)}
        </div>
      )}
      {activeTab === 'exercises' && (
        <div style={{ background: '#111128', border: '1px solid #1e1e3a', borderRadius: 10, padding: '18px 22px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Try These Yourself</div>
          {mod.exercises.map((ex, i) => <ExerciseCard key={i} exercise={ex} index={i} />)}
        </div>
      )}

      <div style={{ marginTop: 24, display: 'flex', gap: 12 }}>
        <button
          onClick={onToggleComplete}
          style={{
            padding: '9px 22px', fontSize: 14, fontWeight: 600, borderRadius: 8,
            cursor: 'pointer', fontFamily: 'inherit',
            background: isCompleted ? '#22c55e' : '#1e1e3a',
            color: isCompleted ? '#fff' : '#94a3b8',
            border: isCompleted ? '1px solid #22c55e' : '1px solid #2a2a4a',
          }}
        >
          {isCompleted ? '\u2713 Completed' : 'Mark Complete'}
        </button>
        {hasNext && (
          <button
            onClick={onNextModule}
            style={{
              padding: '9px 22px', fontSize: 14, fontWeight: 600, borderRadius: 8,
              cursor: 'pointer', fontFamily: 'inherit',
              background: '#6366f1', color: '#fff', border: 'none',
            }}
          >
            Next Module {'\u2192'}
          </button>
        )}
      </div>
    </div>
  );
}
