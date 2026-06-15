import type { RecoverloopState } from '../features/recoverloop-console/recoverloop-console.store';

export const recoverloopFixture = {
  initialState: {
    screen: 'pipeline-board',
    bridgeHealthy: true,
    recovering: false,
    live: true,
    lastSyncedAt: Date.now(),
    feedbacks: [
      {
        id: 'fb-001',
        title: 'Sample recovery feedback',
        body: 'Initial context for the recovery loop.',
        status: 'open' as const,
        createdAt: Date.now() - 1000 * 60 * 5,
      },
    ],
    editorDraft: null,
    logs: [],
  } satisfies RecoverloopState,
};
