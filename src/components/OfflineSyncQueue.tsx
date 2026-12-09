import { Loader2, RotateCcw } from 'lucide-react';
import type { NetworkMode } from '../data/sublatency';

export type SyncStatus = 'idle' | 'queued' | 'syncing' | 'synced';

export interface QueuedEvent {
  id: string;
  payload: string;
  modality: string;
  timestamp: string;
}

interface OfflineSyncQueueProps {
  mode: NetworkMode;
  syncStatus: SyncStatus;
  pendingQueue: QueuedEvent[];
  syncedCount: number;
  onReset: () => void;
}

export function OfflineSyncQueue({
  mode,
  syncStatus,
  pendingQueue,
  syncedCount,
  onReset,
}: OfflineSyncQueueProps) {
  const statusLabels: Record<SyncStatus, string> = {
    idle: 'Standing by',
    queued: 'Buffered locally (offline)',
    syncing: 'Synchronizing to cloud...',
    synced: 'Reconciled with cloud',
  };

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

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#52525B] bg-white border border-[#E5E7EB] rounded-md hover:text-[#0A0A0A] hover:border-[#D4D4D8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border border-[#E5E7EB] rounded-lg px-3.5 py-2.5">
          <div className="text-[11px] text-[#71717A]">Pending queue</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#0A0A0A] tabular-nums">
            {pendingQueue.length}
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-lg px-3.5 py-2.5">
          <div className="text-[11px] text-[#71717A]">Synchronized events</div>
          <div className="mt-1 font-mono text-xl font-semibold text-[#0A0A0A] tabular-nums">
            {syncedCount}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#71717A]">Sync state:</span>
        <span className="font-mono text-[#0A0A0A]">{statusLabels[syncStatus]}</span>
      </div>

      {pendingQueue.length > 0 ? (
        <div className="space-y-1.5 pt-1">
          <div className="text-[11px] font-medium text-[#52525B]">
            Buffered events waiting for connectivity
          </div>
          <ul className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
            {pendingQueue.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 bg-white border border-[#E5E7EB] rounded-md px-2.5 py-1.5 text-xs"
              >
                <span className="truncate text-[#0A0A0A]">{item.payload}</span>
                <span className="font-mono text-[10px] text-[#71717A] shrink-0">
                  {item.timestamp}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="text-xs text-[#71717A]">
          {mode === 'offline'
            ? 'Run a simulation in Offline Mode to buffer local events in the sync queue.'
            : 'Switch to Offline Mode, queue local runs, then return to Cloud Mode to observe simulated reconciliation.'}
        </p>
      )}
    </div>
  );
}
