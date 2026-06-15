import type { RecoverloopState } from './recoverloop-console.store';

const STORAGE_KEY = 'recoverloop-console-state';

export const recoverloopRepo = {
  load(): RecoverloopState | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as RecoverloopState;
    } catch {
      return null;
    }
  },

  save(state: RecoverloopState): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage may be unavailable in some test environments.
    }
  },

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore cleanup failures.
    }
  },
};
