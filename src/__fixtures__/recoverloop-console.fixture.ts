import type { FeedbackRecord, OperationRecord, Settings } from '../features/recoverloop-console/recoverloop-console.store';

export const seedFeedbacks: FeedbackRecord[] = [
  {
    id: 'fb-001',
    title: 'Pipeline stage timeout on recovery loop',
    body: 'The recovery loop occasionally stalls when the downstream stage takes longer than the configured retry window.',
    status: 'open',
    createdAt: Date.now() - 1000 * 60 * 60 * 2,
  },
  {
    id: 'fb-002',
    title: 'Bridge health probe flaps during restart',
    body: 'Health probe reports flip between healthy and degraded while the bridge service is restarting.',
    status: 'open',
    createdAt: Date.now() - 1000 * 60 * 45,
  },
];

export const seedOperations: OperationRecord[] = [
  {
    id: 'op-001',
    message: 'Loaded feedback records from localStorage',
    status: 'done',
  },
  {
    id: 'op-002',
    message: 'Bridge sync started',
    status: 'running',
  },
];

export const defaultSettings: Settings = {
  apiEndpoint: 'https://api.recoverloop.local/v1',
  refreshInterval: 5000,
  darkMode: false,
};
