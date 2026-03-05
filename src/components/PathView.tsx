'use client';

import { useState, useMemo } from 'react';
import { PATHS } from '@/data/paths';
import { getAllModules } from '@/data/modules';
import { useProgress } from '@/hooks/useProgress';
import Sidebar from '@/components/Sidebar';
import ModuleContent from '@/components/ModuleContent';

export default function PathView({ pathId }: { pathId: string }) {
  const { state, mounted, setActivePath, setActiveModule, setActiveTab, toggleComplete } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const allModules = useMemo(() => getAllModules(), []);
  const pathDef = PATHS.find(p => p.id === pathId);
  const pathModules = useMemo(() => {
    if (!pathDef) return [];
    return pathDef.moduleIds
      .map(id => allModules.find(m => m.id === id))
      .filter((m): m is NonNullable<typeof m> => m != null);
  }, [pathDef, allModules]);

  const activeModuleId = state.activePath === pathId
    ? state.activeModuleId
    : (pathDef?.moduleIds[0] || 'core-1');

  const activeModule = pathModules.find(m => m.id === activeModuleId) || pathModules[0];
  const activeIdx = pathModules.indexOf(activeModule);
  const hasNext = activeIdx < pathModules.length - 1;

  if (!pathDef || pathModules.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#e2e8f0' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>{'\uD83D\uDD0D'}</div>
          <h2 style={{ margin: '0 0 8px' }}>Path not found</h2>
          <a href="/" style={{ color: '#6366f1' }}>Back to paths</a>
        </div>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div style={{ display: 'flex', height: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif", background: '#0a0a1a' }}>
        <div style={{ width: 290, flexShrink: 0, background: '#0f0f23', borderRight: '1px solid #1e1e3a' }} />
        <div style={{ flex: 1 }} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: "'Segoe UI', system-ui, sans-serif", background: '#0a0a1a', color: '#e2e8f0' }}>
      <Sidebar
        modules={pathModules}
        activeModuleId={activeModuleId}
        completedModules={state.completedModules}
        activePath={pathId}
        onSelectModule={(id) => {
          setActiveModule(id);
          if (state.activePath !== pathId) setActivePath(pathId, id);
        }}
        onSwitchPath={(newPathId, firstModuleId) => {
          setActivePath(newPathId, firstModuleId);
          window.location.href = `/${newPathId}`;
        }}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />
      {activeModule && (
        <ModuleContent
          module={activeModule}
          modules={pathModules}
          activeTab={state.activeTab}
          isCompleted={!!state.completedModules[activeModule.id]}
          onTabChange={setActiveTab}
          onToggleComplete={() => toggleComplete(activeModule.id)}
          onNextModule={() => {
            if (hasNext) setActiveModule(pathModules[activeIdx + 1].id);
          }}
          hasNext={hasNext}
          onOpenMobileSidebar={() => setMobileOpen(true)}
        />
      )}
    </div>
  );
}
