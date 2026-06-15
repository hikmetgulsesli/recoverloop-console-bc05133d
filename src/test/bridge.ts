import { recoverloopRepo } from '../features/recoverloop-console/recoverloop-console.repo';

/**
 * Test bridge for RecoverLoop Console.
 *
 * Provides scoped helpers to reset persistence between test runs without
 * reaching into implementation details.
 */
export function resetRecoverloopPersistence(): void {
  recoverloopRepo.clear();
}

export function readRecoverloopPersistence(): unknown {
  try {
    const raw = localStorage.getItem('recoverloop-console-state');
    return raw ? (JSON.parse(raw) as unknown) : null;
  } catch {
    return null;
  }
}
