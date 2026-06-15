import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from 'react';
import type { Dispatch, ReactNode } from 'react';
import { recoverloopFixture } from '../../__fixtures__/recoverloop-console.fixture';
import { recoverloopRepo } from './recoverloop-console.repo';

export type ScreenId =
  | 'pipeline-board'
  | 'feedback-operations'
  | 'settings'
  | 'feedback-editor'
  | 'empty';

export interface Feedback {
  id: string;
  title: string;
  body: string;
  status: 'open' | 'closed';
  createdAt: number;
}

export interface RecoverloopState {
  screen: ScreenId;
  bridgeHealthy: boolean;
  recovering: boolean;
  live: boolean;
  lastSyncedAt: number;
  feedbacks: Feedback[];
  editorDraft: { id?: string; title: string; body: string } | null;
  logs: string[];
}

export type RecoverloopAction =
  | { type: 'NAVIGATE'; payload: ScreenId }
  | { type: 'TICK' }
  | { type: 'CREATE_FEEDBACK' }
  | { type: 'EDIT_FEEDBACK'; payload: string }
  | { type: 'SAVE_FEEDBACK' }
  | { type: 'CANCEL_EDIT' }
  | { type: 'UPDATE_DRAFT'; payload: Partial<{ title: string; body: string }> }
  | { type: 'HALT_RECOVERY' }
  | { type: 'MANUAL_OVERRIDE' }
  | { type: 'CLEAR_ALL' }
  | { type: 'RESET_DEFAULTS' }
  | { type: 'SAVE_PREFERENCES' }
  | { type: 'RETRY_LOAD' }
  | { type: 'EXPORT' }
  | { type: 'FILTER' }
  | { type: 'SORT' }
  | { type: 'TOGGLE_LIVE' }
  | { type: 'ADD_LOG'; payload: string };

function makeInitialState(): RecoverloopState {
  return recoverloopRepo.load() ?? recoverloopFixture.initialState;
}

function reducer(
  state: RecoverloopState,
  action: RecoverloopAction
): RecoverloopState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, screen: action.payload };

    case 'TICK': {
      const now = Date.now();
      const healthy = Math.floor(now / 5000) % 2 === 0;
      return {
        ...state,
        lastSyncedAt: now,
        bridgeHealthy: healthy,
        recovering: !healthy,
      };
    }

    case 'CREATE_FEEDBACK':
      return {
        ...state,
        screen: 'feedback-editor',
        editorDraft: { title: '', body: '' },
      };

    case 'EDIT_FEEDBACK': {
      const fb = state.feedbacks.find((f) => f.id === action.payload);
      return {
        ...state,
        screen: 'feedback-editor',
        editorDraft: fb
          ? { id: fb.id, title: fb.title, body: fb.body }
          : { title: '', body: '' },
      };
    }

    case 'UPDATE_DRAFT':
      return {
        ...state,
        editorDraft: state.editorDraft
          ? { ...state.editorDraft, ...action.payload }
          : null,
      };

    case 'SAVE_FEEDBACK': {
      if (!state.editorDraft) return state;
      const draft = state.editorDraft;
      if (draft.id) {
        return {
          ...state,
          feedbacks: state.feedbacks.map((f) =>
            f.id === draft.id
              ? { ...f, title: draft.title || f.title, body: draft.body }
              : f
          ),
          editorDraft: null,
          screen: 'feedback-operations',
        };
      }
      const newFb: Feedback = {
        id: `fb-${Date.now()}`,
        title: draft.title || 'Untitled feedback',
        body: draft.body || '',
        status: 'open',
        createdAt: Date.now(),
      };
      return {
        ...state,
        feedbacks: [...state.feedbacks, newFb],
        editorDraft: null,
        screen: 'feedback-operations',
      };
    }

    case 'CANCEL_EDIT':
      return { ...state, editorDraft: null, screen: 'feedback-operations' };

    case 'HALT_RECOVERY':
      return { ...state, recovering: false, live: false };

    case 'MANUAL_OVERRIDE':
      return { ...state, recovering: false, bridgeHealthy: true, live: true };

    case 'CLEAR_ALL':
      return { ...state, feedbacks: [] };

    case 'RESET_DEFAULTS':
      return { ...recoverloopFixture.initialState, screen: 'settings' };

    case 'SAVE_PREFERENCES':
      return { ...state, screen: 'pipeline-board' };

    case 'RETRY_LOAD':
      return {
        ...state,
        screen: 'pipeline-board',
        bridgeHealthy: true,
        recovering: false,
        live: true,
      };

    case 'EXPORT':
      return { ...state, logs: [...state.logs, `export-${Date.now()}`] };

    case 'FILTER':
    case 'SORT':
      return state;

    case 'TOGGLE_LIVE':
      return { ...state, live: !state.live };

    case 'ADD_LOG':
      return { ...state, logs: [...state.logs, action.payload] };

    default:
      return state;
  }
}

export interface RecoverloopActions {
  navigate: (screen: ScreenId) => void;
  tick: () => void;
  createFeedback: () => void;
  editFeedback: (id: string) => void;
  saveFeedback: () => void;
  cancelEdit: () => void;
  updateDraft: (patch: Partial<{ title: string; body: string }>) => void;
  haltRecovery: () => void;
  manualOverride: () => void;
  clearAll: () => void;
  resetDefaults: () => void;
  savePreferences: () => void;
  retryLoad: () => void;
  exportData: () => void;
  filter: () => void;
  sort: () => void;
  toggleLive: () => void;
  addLog: (msg: string) => void;
}

export interface RecoverloopApi {
  state: RecoverloopState;
  dispatch: Dispatch<RecoverloopAction>;
  actions: RecoverloopActions;
}

const StoreContext = createContext<RecoverloopApi | null>(null);

export function RecoverloopProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, makeInitialState);

  const actions: RecoverloopActions = useMemo(
    () => ({
      navigate: (screen) => dispatch({ type: 'NAVIGATE', payload: screen }),
      tick: () => dispatch({ type: 'TICK' }),
      createFeedback: () => dispatch({ type: 'CREATE_FEEDBACK' }),
      editFeedback: (id) => dispatch({ type: 'EDIT_FEEDBACK', payload: id }),
      saveFeedback: () => dispatch({ type: 'SAVE_FEEDBACK' }),
      cancelEdit: () => dispatch({ type: 'CANCEL_EDIT' }),
      updateDraft: (patch) =>
        dispatch({ type: 'UPDATE_DRAFT', payload: patch }),
      haltRecovery: () => dispatch({ type: 'HALT_RECOVERY' }),
      manualOverride: () => dispatch({ type: 'MANUAL_OVERRIDE' }),
      clearAll: () => dispatch({ type: 'CLEAR_ALL' }),
      resetDefaults: () => dispatch({ type: 'RESET_DEFAULTS' }),
      savePreferences: () => dispatch({ type: 'SAVE_PREFERENCES' }),
      retryLoad: () => dispatch({ type: 'RETRY_LOAD' }),
      exportData: () => dispatch({ type: 'EXPORT' }),
      filter: () => dispatch({ type: 'FILTER' }),
      sort: () => dispatch({ type: 'SORT' }),
      toggleLive: () => dispatch({ type: 'TOGGLE_LIVE' }),
      addLog: (msg) => dispatch({ type: 'ADD_LOG', payload: msg }),
    }),
    []
  );

  useEffect(() => {
    recoverloopRepo.save(state);
  }, [state]);

  useEffect(() => {
    const api: RecoverloopApi = { state, dispatch, actions };
    (globalThis as typeof globalThis & { app?: RecoverloopApi }).app = api;
  }, [state, actions]);

  useEffect(() => {
    const handle = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(handle);
  }, []);

  return (
    <StoreContext.Provider value={{ state, dispatch, actions }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useRecoverloopStore(): RecoverloopApi {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('RecoverloopProvider is required');
  return ctx;
}
