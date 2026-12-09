import { Loader2, RefreshCw, RotateCcw } from 'lucide-react';
import {
  formatQueuePayload,
  type OfflineQueueEvent,
  type ReconciliationProgress,
} from '../engine/offlineQueue';
import type { NetworkExecutionDecision } from '../engine/networkMonitor';

export type SyncStatus = 'idle' | 'pending' | 'syncing' | 'reconciled' | 'failed';

interface OfflineSyncQueueProps {
  decision: NetworkExecutionDecision;
  syncStatus: SyncStatus;
  syncMessage: string;
  syncProgress: ReconciliationProgress | null;
  queueEvents: OfflineQueueEvent[];
  onRetrySync: () => void;
  onReset: () => void;
}

export function OfflineSyncQueue({
  decision,
  syncStatus,
  syncMessage,
  syncProgress,
  queueEvents,
  onRetrySync,
  onReset,
}: OfflineSyncQueueProps) {
  const pendingEvents = queueEvents.filter(
    (e) => e.status === 'pending' || e.status === 'syncing' || e.status === 'failed',
  );
  const reconciledEvents = queueEvents.filter((e) => e.status === 'reconciled');

  const statusLabels: Record<SyncStatus, string> = {
    idle: 'Standing by',
    pending: 'Pending in LocalStorage',
    syncing: syncProgress
      ? `Syncing (${syncProgress.completed}/${syncProgress.total})...`
      : 'Synchronizing...',
    reconciled: 'Reconciled with cloud',
    failed: 'Delivery failed (retained for retry)',
  };

  const canAttemptSync =
    decision.browserOnline &&
    !decision.manualOfflineMode &&
    pendingEvents.length > 0 &&
    syncStatus !== 'syncing';

  return (
    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E5E7EB]">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-[#0A0A0A]">Offline Sync Queue</h3>
          {syncStatus === 'syncing' && (
            <Loader2
              className="w-3.5 h-3.5 text-[#0A0A0A] animate-spin"
              aria-label="Synchronization activity indicator"
            />
          )}
        </div>

        <div className="flex items-center gap-2">
          {canAttemptSync && (
            <button
              type="button"
              onClick={onRetrySync}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-md hover:border-[#0A0A0A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reconcile</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#52525B] bg-white border border-[#E5E7EB] rounded-md hover:text-[#0A0A0A] hover:border-[#D4D4D8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-[#E5E7EB] rounded-lg px-3.5 py-2.5">
          <div className="text-[11px] text-[#71717A]">Pending queue</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#0A0A0A] tabular-nums">
            {pendingEvents.length}
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-lg px-3.5 py-2.5">
          <div className="text-[11px] text-[#71717A]">Reconciled events</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#0A0A0A] tabular-nums">
            {reconciledEvents.length}
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#71717A]">Sync state:</span>
          <span className="font-mono text-[#0A0A0A]">{statusLabels[syncStatus]}</span>
        </div>
        {syncMessage && (
          <p className="text-[11px] text-[#52525B] leading-snug">{syncMessage}</p>
        )}
      </div>

      {queueEvents.length > 0 ? (
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] font-medium text-[#52525B]">
            Persisted in localStorage (sublatency_offline_queue)
          </div>
          <ul className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
            {queueEvents.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 bg-white border border-[#E5E7EB] rounded-md px-2.5 py-1.5 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded bg-[#FAFAFA] border border-[#E5E7EB] text-[#0A0A0A] shrink-0">
                    {item.type}
                  </span>
                  <span className="truncate text-[#0A0A0A]">
                    {formatQueuePayload(item.payload)}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[10px] text-[#52525B]">
                    {item.status}
                    {item.retryCount > 0 ? ` (r${item.retryCount})` : ''}
                  </span>
                  <span className="font-mono text-[10px] text-[#71717A]">
                    {item.createdAt.slice(11, 19)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-xs text-[#71717A]">
          {decision.effectiveExecutionMode === 'LOCAL_EDGE'
            ? 'Run an inference in Offline Mode or while disconnected to persist events in sublatency_offline_queue.'
            : 'Switch to Offline Mode or disconnect your browser network to test persistent local event queuing.'}
        </p>
      )}
    </div>
  );
}
