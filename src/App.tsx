import { useMemo } from 'react';
import { RecoverloopProvider, useRecoverloopStore } from './features/recoverloop-console/recoverloop-console.store';
import {
  EmptyAndErrorRecoveryRecoverloopConsole,
  FeedbackEditorRecoverloopConsole,
  FeedbackOperationsRecoverloopConsole,
  PipelineBoardRecoverloopConsole,
  SettingsAndPreferencesRecoverloopConsole,
} from './screens';
import type {
  EmptyAndErrorRecoveryRecoverloopConsoleActionId,
  FeedbackEditorRecoverloopConsoleActionId,
  FeedbackOperationsRecoverloopConsoleActionId,
  PipelineBoardRecoverloopConsoleActionId,
  SettingsAndPreferencesRecoverloopConsoleActionId,
} from './screens';

const noop = () => undefined;

function AppShell() {
  const { state, actions } = useRecoverloopStore();

  const navigateTo = (screen: Parameters<typeof actions.navigate>[0]) =>
    actions.navigate(screen);

  const pipelineActions = useMemo<
    Partial<Record<PipelineBoardRecoverloopConsoleActionId, () => void>>
  >(
    () => ({
      'create-feedback-1': actions.createFeedback,
      'notifications-2': noop,
      'account-circle-3': noop,
      'filter-4': actions.filter,
      'sort-5': actions.sort,
      'more-horiz-6': noop,
      'add-action-7': actions.createFeedback,
      'more-horiz-8': noop,
      'add-action-9': actions.createFeedback,
      'more-horiz-10': noop,
      'add-action-11': actions.createFeedback,
      'more-horiz-12': noop,
      'add-action-13': actions.createFeedback,
      'more-horiz-14': noop,
      'add-action-15': actions.createFeedback,
      'feedback-operations-1': () => navigateTo('feedback-operations'),
      'pipeline-board-2': () => navigateTo('pipeline-board'),
      'settings-3': () => navigateTo('settings'),
      'help-4': noop,
      'documentation-5': noop,
      'live-6': actions.toggleLive,
      'recovering-7': noop,
      'last-synced-2m-ago-8': noop,
      'bridge-status-healthy-9': noop,
    }),
    [actions]
  );

  const feedbackOpsActions = useMemo<
    Partial<Record<FeedbackOperationsRecoverloopConsoleActionId, () => void>>
  >(
    () => ({
      'menu-1': noop,
      'create-feedback-2': actions.createFeedback,
      'notifications-3': noop,
      'account-circle-4': noop,
      'clear-all-5': actions.clearAll,
      'close-6': () => navigateTo('pipeline-board'),
      'filter-7': actions.filter,
      'export-8': actions.exportData,
      'edit-9': noop,
      'edit-10': noop,
      'retry-load-11': actions.retryLoad,
      'edit-12': noop,
      'close-13': () => navigateTo('pipeline-board'),
      'halt-recovery-14': actions.haltRecovery,
      'manual-override-15': actions.manualOverride,
      'feedback-operations-1': () => navigateTo('feedback-operations'),
      'pipeline-board-2': () => navigateTo('pipeline-board'),
      'settings-3': () => navigateTo('settings'),
      'help-4': noop,
      'documentation-5': noop,
      'live-6': actions.toggleLive,
      'recovering-7': noop,
      'last-synced-2m-ago-8': noop,
      'bridge-status-healthy-9': noop,
    }),
    [actions]
  );

  const settingsActions = useMemo<
    Partial<Record<SettingsAndPreferencesRecoverloopConsoleActionId, () => void>>
  >(
    () => ({
      'create-feedback-1': actions.createFeedback,
      'notifications-2': noop,
      'account-circle-3': noop,
      'close-4': () => navigateTo('pipeline-board'),
      'copy-5': noop,
      'copy-6': noop,
      'rotate-7': noop,
      'new-filter-8': actions.filter,
      'edit-9': noop,
      'delete-10': noop,
      'edit-11': noop,
      'delete-12': noop,
      'edit-13': noop,
      'delete-14': noop,
      'reset-to-defaults-15': actions.resetDefaults,
      'save-preferences-16': actions.savePreferences,
      'feedback-operations-1': () => navigateTo('feedback-operations'),
      'pipeline-board-2': () => navigateTo('pipeline-board'),
      'settings-3': () => navigateTo('settings'),
      'help-4': noop,
      'documentation-5': noop,
      'live-6': actions.toggleLive,
      'recovering-7': noop,
      'last-synced-2m-ago-8': noop,
      'bridge-status-healthy-9': noop,
    }),
    [actions]
  );

  const editorActions = useMemo<
    Partial<Record<FeedbackEditorRecoverloopConsoleActionId, () => void>>
  >(
    () => ({
      'go-back-1': () => navigateTo('feedback-operations'),
      'cancel-edit-2': actions.cancelEdit,
      'save-record-3': actions.saveFeedback,
      'format-bold-4': noop,
      'format-italic-5': noop,
      'code-6': noop,
      'format-list-bulleted-7': noop,
    }),
    [actions]
  );

  const emptyActions = useMemo<
    Partial<Record<EmptyAndErrorRecoveryRecoverloopConsoleActionId, () => void>>
  >(
    () => ({
      'menu-1': noop,
      'notifications-2': noop,
      'account-circle-3': noop,
      'create-feedback-4': actions.createFeedback,
      'retry-load-5': actions.retryLoad,
      'create-first-feedback-6': actions.createFeedback,
      'live-1': actions.toggleLive,
      'recovering-2': noop,
      'bridge-status-logs-3': noop,
    }),
    [actions]
  );

  return (
    <div
      data-setfarm-root="recoverloop-console"
      data-testid="setfarm-app-root"
      className="relative h-screen w-full overflow-hidden flex flex-row bg-slate-50 text-slate-950"
    >
      {state.screen === 'pipeline-board' && (
        <PipelineBoardRecoverloopConsole actions={pipelineActions} />
      )}
      {state.screen === 'feedback-operations' && (
        <FeedbackOperationsRecoverloopConsole actions={feedbackOpsActions} />
      )}
      {state.screen === 'settings' && (
        <SettingsAndPreferencesRecoverloopConsole actions={settingsActions} />
      )}
      {state.screen === 'feedback-editor' && (
        <FeedbackEditorRecoverloopConsole actions={editorActions} />
      )}
      {state.screen === 'empty' && (
        <EmptyAndErrorRecoveryRecoverloopConsole actions={emptyActions} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <RecoverloopProvider>
      <AppShell />
    </RecoverloopProvider>
  );
}
