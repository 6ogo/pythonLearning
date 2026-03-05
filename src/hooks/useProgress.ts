'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { loadStorage, saveStorage, getDefaultState, StorageData } from '@/lib/storage';

export function useProgress() {
  const [state, setState] = useState<StorageData>(getDefaultState);
  const [mounted, setMounted] = useState(false);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setState(loadStorage());
    setMounted(true);
  }, []);

  const persist = useCallback((newState: StorageData) => {
    setState(newState);
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => saveStorage(newState), 300);
  }, []);

  const setActivePath = useCallback((pathId: string, firstModuleId: string) => {
    setState(prev => {
      const next = {
        ...prev,
        activePath: pathId,
        activeModuleId: prev.pathProgress[pathId]?.lastModuleId || firstModuleId,
        activeTab: 'code' as const,
        pathProgress: {
          ...prev.pathProgress,
          [pathId]: {
            startedAt: prev.pathProgress[pathId]?.startedAt || new Date().toISOString(),
            lastAccessedAt: new Date().toISOString(),
            lastModuleId: prev.pathProgress[pathId]?.lastModuleId || firstModuleId,
          },
        },
      };
      persist(next);
      return next;
    });
  }, [persist]);

  const setActiveModule = useCallback((moduleId: string) => {
    setState(prev => {
      const next = {
        ...prev,
        activeModuleId: moduleId,
        activeTab: 'code' as const,
        pathProgress: {
          ...prev.pathProgress,
          [prev.activePath]: {
            ...prev.pathProgress[prev.activePath],
            lastAccessedAt: new Date().toISOString(),
            lastModuleId: moduleId,
          },
        },
      };
      persist(next);
      return next;
    });
  }, [persist]);

  const setActiveTab = useCallback((tab: 'code' | 'resources' | 'exercises') => {
    setState(prev => {
      const next = { ...prev, activeTab: tab };
      persist(next);
      return next;
    });
  }, [persist]);

  const toggleComplete = useCallback((moduleId: string) => {
    setState(prev => {
      const completedModules = { ...prev.completedModules };
      if (completedModules[moduleId]) {
        delete completedModules[moduleId];
      } else {
        completedModules[moduleId] = true;
      }
      const next = { ...prev, completedModules };
      persist(next);
      return next;
    });
  }, [persist]);

  return {
    state,
    mounted,
    setActivePath,
    setActiveModule,
    setActiveTab,
    toggleComplete,
  };
}
