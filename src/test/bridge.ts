import {
  actions,
  dispatch,
  getState,
  type RecoverloopState,
  type ScreenName,
} from '../features/recoverloop-console/recoverloop-console.store';

export type AppHandle = {
  state: RecoverloopState;
  actions: typeof actions;
  dispatch: typeof dispatch;
};

export function getApp(): AppHandle {
  return (globalThis as unknown as { app: AppHandle }).app;
}

export function tickApp(): void {
  getApp().dispatch(getApp().actions.tick());
}

export function navigateTo(screen: ScreenName): void {
  getApp().dispatch(actions.navigate(screen));
}

export function resetRuntime(): void {
  dispatch(actions.navigate('pipeline-board'));
}
