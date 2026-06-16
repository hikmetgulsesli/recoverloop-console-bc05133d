import { useSyncExternalStore } from 'react';
import { loadState, saveState } from './recoverloop-console.repo';
import { defaultSettings, seedFeedbacks, seedOperations } from '../../__fixtures__/recoverloop-console.fixture';

export type ScreenName =
  | 'pipeline-board'
  | 'feedback-operations'
  | 'settings'
  | 'feedback-editor'
  | 'empty-error';

export interface FeedbackRecord {
  id: string;
  title: string;
  body: string;
  status: 'open' | 'closed';
  createdAt: number;
}

export interface OperationRecord {
  id: string;
  message: string;
  status: 'idle' | 'running' | 'done' | 'error';
}

export interface Settings {
  apiEndpoint: string;
  refreshInterval: number;
  darkMode: boolean;
}

export interface RecoverloopState {
  screen: ScreenName;
  feedbacks: FeedbackRecord[];
  operations: OperationRecord[];
  settings: Settings;
  bridge: {
    live: boolean;
    recovering: boolean;
    status: 'healthy' | 'degraded' | 'offline';
    lastSyncedAt: number;
  };
  tick: number;
}

type Action =
  | { type: 'navigate'; screen: ScreenName }
  | { type: 'tick' }
  | { type: 'create-feedback'; title?: string }
  | { type: 'save-feedback' }
  | { type: 'cancel-edit' }
  | { type: 'delete-feedback'; id: string }
  | { type: 'clear-all' }
  | { type: 'retry-load' }
  | { type: 'halt-recovery' }
  | { type: 'manual-override' }
  | { type: 'toggle-live' }
  | { type: 'toggle-recovering' }
  | { type: 'update-settings'; settings: Partial<Settings> }
  | { type: 'reset-settings' }
  | { type: 'add-action' }
  | { type: 'noop' };

const fallbackState: RecoverloopState = {
  screen: 'pipeline-board',
  feedbacks: seedFeedbacks,
  operations: seedOperations,
  settings: defaultSettings,
  bridge: {
    live: true,
    recovering: false,
    status: 'healthy',
    lastSyncedAt: Date.now(),
  },
  tick: 0,
};

function hydrate(): RecoverloopState {
  const saved = loadState();
  if (!saved || typeof saved !== 'object') return fallbackState;
  const partial = saved as Partial<RecoverloopState>;
  return {
    ...fallbackState,
    ...partial,
    bridge: { ...fallbackState.bridge, ...(partial.bridge ?? {}) },
    settings: { ...fallbackState.settings, ...(partial.settings ?? {}) },
  };
}

let state = hydrate();
const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

export function getState(): RecoverloopState {
  return state;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function dispatch(action: Action): void {
  state = reducer(state, action);
  saveState(state);
  emit();
}

function reducer(state: RecoverloopState, action: Action): RecoverloopState {
  switch (action.type) {
    case 'navigate':
      return { ...state, screen: action.screen };

    case 'tick': {
      const nextTick = state.tick + 1;
      const now = Date.now();
      return {
        ...state,
        tick: nextTick,
        bridge: { ...state.bridge, lastSyncedAt: now },
      };
    }

    case 'create-feedback': {
      const feedback: FeedbackRecord = {
        id: `fb-${Date.now()}`,
        title: action.title ?? 'New feedback',
        body: '',
        status: 'open',
        createdAt: Date.now(),
      };
      return { ...state, feedbacks: [feedback, ...state.feedbacks], screen: 'pipeline-board' };
    }

    case 'save-feedback': {
      const feedback: FeedbackRecord = {
        id: `fb-${Date.now()}`,
        title: 'Untitled feedback',
        body: '',
        status: 'open',
        createdAt: Date.now(),
      };
      return { ...state, feedbacks: [feedback, ...state.feedbacks], screen: 'pipeline-board' };
    }

    case 'cancel-edit':
      return { ...state, screen: 'pipeline-board' };

    case 'delete-feedback':
      return {
        ...state,
        feedbacks: state.feedbacks.filter((feedback) => feedback.id !== action.id),
      };

    case 'clear-all':
      return { ...state, feedbacks: [], operations: [] };

    case 'retry-load':
      return { ...state, bridge: { ...state.bridge, status: 'healthy' } };

    case 'halt-recovery':
      return {
        ...state,
        bridge: { ...state.bridge, recovering: false, status: 'degraded' },
      };

    case 'manual-override':
      return {
        ...state,
        bridge: { ...state.bridge, recovering: false, status: 'healthy' },
      };

    case 'toggle-live':
      return { ...state, bridge: { ...state.bridge, live: !state.bridge.live } };

    case 'toggle-recovering':
      return {
        ...state,
        bridge: { ...state.bridge, recovering: !state.bridge.recovering },
      };

    case 'update-settings':
      return { ...state, settings: { ...state.settings, ...action.settings } };

    case 'reset-settings':
      return { ...state, settings: defaultSettings };

    case 'add-action': {
      const operation: OperationRecord = {
        id: `op-${Date.now()}`,
        message: 'New action added',
        status: 'idle',
      };
      return { ...state, operations: [operation, ...state.operations] };
    }

    case 'noop':
    default:
      return state;
  }
}

export const actions = {
  navigate: (screen: ScreenName): Action => ({ type: 'navigate', screen }),
  tick: (): Action => ({ type: 'tick' }),
  createFeedback: (title?: string): Action => ({ type: 'create-feedback', title }),
  saveFeedback: (): Action => ({ type: 'save-feedback' }),
  cancelEdit: (): Action => ({ type: 'cancel-edit' }),
  deleteFeedback: (id: string): Action => ({ type: 'delete-feedback', id }),
  clearAll: (): Action => ({ type: 'clear-all' }),
  retryLoad: (): Action => ({ type: 'retry-load' }),
  haltRecovery: (): Action => ({ type: 'halt-recovery' }),
  manualOverride: (): Action => ({ type: 'manual-override' }),
  toggleLive: (): Action => ({ type: 'toggle-live' }),
  toggleRecovering: (): Action => ({ type: 'toggle-recovering' }),
  updateSettings: (settings: Partial<Settings>): Action => ({ type: 'update-settings', settings }),
  resetSettings: (): Action => ({ type: 'reset-settings' }),
  addAction: (): Action => ({ type: 'add-action' }),
  noop: (): Action => ({ type: 'noop' }),
};

export function useRecoverloopStore(): RecoverloopState {
  return useSyncExternalStore(subscribe, getState, getState);
}

declare global {
  interface Window {
    app?: {
      state: RecoverloopState;
      actions: typeof actions;
      dispatch: typeof dispatch;
    };
  }
}

if (typeof window !== 'undefined') {
  window.app = {
    get state() {
      return state;
    },
    actions,
    dispatch,
  };
}
