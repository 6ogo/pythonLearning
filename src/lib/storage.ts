import { STORAGE_KEY } from './constants';

export interface StorageData {
  version: number;
  activePath: string;
  activeModuleId: string;
  activeTab: 'code' | 'resources' | 'exercises';
  completedModules: Record<string, boolean>;
  pathProgress: Record<string, {
    startedAt: string;
    lastAccessedAt: string;
    lastModuleId: string;
  }>;
}

const DEFAULT_STATE: StorageData = {
  version: 2,
  activePath: 'core',
  activeModuleId: 'core-1',
  activeTab: 'code',
  completedModules: {},
  pathProgress: {},
};

export function loadStorage(): StorageData {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw);
    if (parsed.version !== 2) return migrateStorage(parsed);
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveStorage(data: StorageData): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // storage full or unavailable
  }
}

function migrateStorage(old: Record<string, unknown>): StorageData {
  // v1 had numeric IDs and no paths — migrate completed modules
  const state = { ...DEFAULT_STATE };
  if (old.completed && typeof old.completed === 'object') {
    const completed = old.completed as Record<string, boolean>;
    for (const key of Object.keys(completed)) {
      const numId = parseInt(key);
      if (!isNaN(numId) && numId >= 1 && numId <= 6) {
        state.completedModules[`core-${numId}`] = true;
      }
    }
  }
  return state;
}

export function getDefaultState(): StorageData {
  return { ...DEFAULT_STATE };
}
