import { useEffect } from 'react';
import {
  EmptyAndErrorRecoveryRecoverloopConsole,
  FeedbackEditorRecoverloopConsole,
  FeedbackOperationsRecoverloopConsole,
  PipelineBoardRecoverloopConsole,
  SettingsAndPreferencesRecoverloopConsole,
  type EmptyAndErrorRecoveryRecoverloopConsoleProps,
  type FeedbackEditorRecoverloopConsoleProps,
  type FeedbackOperationsRecoverloopConsoleProps,
  type PipelineBoardRecoverloopConsoleProps,
  type SettingsAndPreferencesRecoverloopConsoleProps,
} from './screens';
import { actions, dispatch, useRecoverloopStore } from './features/recoverloop-console/recoverloop-console.store';

const TICK_MS = 1000;

export default function App() {
  const state = useRecoverloopStore();

  useEffect(() => {
    const handle = setInterval(() => dispatch(actions.tick()), TICK_MS);
    return () => clearInterval(handle);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.app = {
        get state() {
          return state;
        },
        actions,
        dispatch,
      };
    }
  }, [state]);

  const currentScreen = state.screen;

  return (
    <div
      data-setfarm-root="baseline"
      data-testid="setfarm-app-root"
      className="relative h-screen min-h-screen w-full overflow-hidden flex bg-slate-50 text-slate-950"
    >
      {currentScreen === 'pipeline-board' && (
        <PipelineBoardRecoverloopConsole actions={pipelineBoardActions()} />
      )}
      {currentScreen === 'feedback-operations' && (
        <FeedbackOperationsRecoverloopConsole actions={feedbackOperationsActions()} />
      )}
      {currentScreen === 'settings' && (
        <SettingsAndPreferencesRecoverloopConsole actions={settingsActions()} />
      )}
      {currentScreen === 'feedback-editor' && (
        <FeedbackEditorRecoverloopConsole actions={feedbackEditorActions()} />
      )}
      {(currentScreen === 'empty-error' || !currentScreen) && (
        <EmptyAndErrorRecoveryRecoverloopConsole actions={emptyAndErrorActions()} />
      )}
    </div>
  );
}

function commonNavActions(): Record<string, () => void> {
  return {
    'feedback-operations-1': () => dispatch(actions.navigate('feedback-operations')),
    'pipeline-board-2': () => dispatch(actions.navigate('pipeline-board')),
    'settings-3': () => dispatch(actions.navigate('settings')),
    'help-4': () => dispatch(actions.noop()),
    'documentation-5': () => dispatch(actions.noop()),
    'live-6': () => dispatch(actions.toggleLive()),
    'recovering-7': () => dispatch(actions.toggleRecovering()),
    'last-synced-2m-ago-8': () => dispatch(actions.noop()),
    'bridge-status-healthy-9': () => dispatch(actions.noop()),
  };
}

function pipelineBoardActions(): NonNullable<PipelineBoardRecoverloopConsoleProps['actions']> {
  return {
    ...commonNavActions(),
    'create-feedback-1': () => dispatch(actions.navigate('feedback-editor')),
    'notifications-2': () => dispatch(actions.noop()),
    'account-circle-3': () => dispatch(actions.noop()),
    'filter-4': () => dispatch(actions.noop()),
    'sort-5': () => dispatch(actions.noop()),
    'more-horiz-6': () => dispatch(actions.noop()),
    'add-action-7': () => dispatch(actions.addAction()),
    'more-horiz-8': () => dispatch(actions.noop()),
    'add-action-9': () => dispatch(actions.addAction()),
    'more-horiz-10': () => dispatch(actions.noop()),
    'add-action-11': () => dispatch(actions.addAction()),
    'more-horiz-12': () => dispatch(actions.noop()),
    'add-action-13': () => dispatch(actions.addAction()),
    'more-horiz-14': () => dispatch(actions.noop()),
    'add-action-15': () => dispatch(actions.addAction()),
  };
}

function feedbackOperationsActions(): NonNullable<FeedbackOperationsRecoverloopConsoleProps['actions']> {
  return {
    ...commonNavActions(),
    'menu-1': () => dispatch(actions.noop()),
    'create-feedback-2': () => dispatch(actions.navigate('feedback-editor')),
    'notifications-3': () => dispatch(actions.noop()),
    'account-circle-4': () => dispatch(actions.noop()),
    'clear-all-5': () => dispatch(actions.clearAll()),
    'close-6': () => dispatch(actions.noop()),
    'filter-7': () => dispatch(actions.noop()),
    'export-8': () => dispatch(actions.noop()),
    'edit-9': () => dispatch(actions.navigate('feedback-editor')),
    'edit-10': () => dispatch(actions.navigate('feedback-editor')),
    'retry-load-11': () => dispatch(actions.retryLoad()),
    'edit-12': () => dispatch(actions.navigate('feedback-editor')),
    'close-13': () => dispatch(actions.noop()),
    'halt-recovery-14': () => dispatch(actions.haltRecovery()),
    'manual-override-15': () => dispatch(actions.manualOverride()),
  };
}

function settingsActions(): NonNullable<SettingsAndPreferencesRecoverloopConsoleProps['actions']> {
  return {
    ...commonNavActions(),
    'create-feedback-1': () => dispatch(actions.navigate('feedback-editor')),
    'notifications-2': () => dispatch(actions.noop()),
    'account-circle-3': () => dispatch(actions.noop()),
    'close-4': () => dispatch(actions.navigate('pipeline-board')),
    'copy-5': () => dispatch(actions.noop()),
    'copy-6': () => dispatch(actions.noop()),
    'rotate-7': () => dispatch(actions.noop()),
    'new-filter-8': () => dispatch(actions.noop()),
    'edit-9': () => dispatch(actions.noop()),
    'delete-10': () => dispatch(actions.noop()),
    'edit-11': () => dispatch(actions.noop()),
    'delete-12': () => dispatch(actions.noop()),
    'edit-13': () => dispatch(actions.noop()),
    'delete-14': () => dispatch(actions.noop()),
    'reset-to-defaults-15': () => dispatch(actions.resetSettings()),
    'save-preferences-16': () => dispatch(actions.noop()),
  };
}

function feedbackEditorActions(): NonNullable<FeedbackEditorRecoverloopConsoleProps['actions']> {
  return {
    'go-back-1': () => dispatch(actions.navigate('pipeline-board')),
    'cancel-edit-2': () => dispatch(actions.cancelEdit()),
    'save-record-3': () => dispatch(actions.saveFeedback()),
    'format-bold-4': () => dispatch(actions.noop()),
    'format-italic-5': () => dispatch(actions.noop()),
    'code-6': () => dispatch(actions.noop()),
    'format-list-bulleted-7': () => dispatch(actions.noop()),
  };
}

function emptyAndErrorActions(): NonNullable<EmptyAndErrorRecoveryRecoverloopConsoleProps['actions']> {
  return {
    ...commonNavActions(),
    'menu-1': () => dispatch(actions.noop()),
    'notifications-2': () => dispatch(actions.noop()),
    'account-circle-3': () => dispatch(actions.noop()),
    'create-feedback-4': () => dispatch(actions.navigate('feedback-editor')),
    'retry-load-5': () => dispatch(actions.retryLoad()),
    'create-first-feedback-6': () => dispatch(actions.navigate('feedback-editor')),
    'bridge-status-logs-3': () => dispatch(actions.noop()),
  };
}
