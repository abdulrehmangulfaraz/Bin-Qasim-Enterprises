export type SyncStatus =
  | 'idle'
  | 'loading'
  | 'syncing'
  | 'synced'
  | 'error'
  | 'unconfigured';

export interface AdminToastItem {
  id: string;
  tone: 'success' | 'error' | 'info';
  title: string;
  detail?: string;
}
