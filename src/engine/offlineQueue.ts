import type { EdgeInferenceResult, EdgeInputType, VisionTelemetryPayload } from './edgeRuntime';

export const OFFLINE_QUEUE_STORAGE_KEY = 'sublatency_offline_queue';

export type QueueEventStatus = 'pending' | 'syncing' | 'reconciled' | 'failed';

export interface OfflineQueueEvent {
  id: string;
  type: EdgeInputType;
  payload: string | VisionTelemetryPayload;
  createdAt: string;
  status: QueueEventStatus;
  retryCount: number;
  lastError?: string;
  inference?: EdgeInferenceResult;
}

export interface ReconciliationProgress {
  completed: number;
  total: number;
  currentEventId: string | null;
}

export interface ReconciliationSummary {
  events: OfflineQueueEvent[];
  cloudConfigured: boolean;
  reconciledCount: number;
  failedCount: number;
  pendingCount: number;
  haltedOffline: boolean;
  message: string;
}

function generateEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `evt_${crypto.randomUUID()}`;
  }
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function isValidStatus(value: unknown): value is QueueEventStatus {
  return value === 'pending' || value === 'syncing' || value === 'reconciled' || value === 'failed';
}

function isValidType(value: unknown): value is EdgeInputType {
  return value === 'text' || value === 'voice' || value === 'vision';
}

export function loadOfflineQueue(): OfflineQueueEvent[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(OFFLINE_QUEUE_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    let normalizedAny = false;
    const validEvents: OfflineQueueEvent[] = [];

    for (const item of parsed) {
      if (!item || typeof item !== 'object') continue;
      const record = item as Record<string, unknown>;
      if (typeof record.id !== 'string' || !record.id) continue;

      const rawStatus = isValidStatus(record.status) ? record.status : 'pending';
      const status: QueueEventStatus = rawStatus === 'syncing' ? 'pending' : rawStatus;
      if (rawStatus === 'syncing') {
        normalizedAny = true;
      }

      const payload =
        typeof record.payload === 'string' ||
        (record.payload && typeof record.payload === 'object' && !Array.isArray(record.payload))
          ? (record.payload as string | VisionTelemetryPayload)
          : '';

      validEvents.push({
        id: record.id,
        type: isValidType(record.type) ? record.type : 'text',
        payload,
        createdAt:
          typeof record.createdAt === 'string' && record.createdAt
            ? record.createdAt
            : new Date().toISOString(),
        status,
        retryCount:
          typeof record.retryCount === 'number' && Number.isFinite(record.retryCount)
            ? Math.max(0, record.retryCount)
            : 0,
        lastError: typeof record.lastError === 'string' ? record.lastError : undefined,
        inference:
          record.inference && typeof record.inference === 'object'
            ? (record.inference as EdgeInferenceResult)
            : undefined,
      });
    }

    if (normalizedAny) {
      saveOfflineQueue(validEvents);
    }

    return validEvents;
  } catch {
    return [];
  }
}

export function saveOfflineQueue(events: OfflineQueueEvent[]): boolean {
  if (typeof window === 'undefined' || !window.localStorage) {
    return false;
  }
  try {
    window.localStorage.setItem(OFFLINE_QUEUE_STORAGE_KEY, JSON.stringify(events));
    return true;
  } catch {
    return false;
  }
}

export function enqueueOfflineEvent(input: {
  id?: string;
  type: EdgeInputType;
  payload: string | VisionTelemetryPayload;
  inference?: EdgeInferenceResult;
}): { events: OfflineQueueEvent[]; createdEvent: OfflineQueueEvent; deduplicated: boolean } {
  const existing = loadOfflineQueue();
  const eventId = input.id ?? generateEventId();

  // Idempotency guard: prevent duplicate entries with the same event ID
  const duplicate = existing.find((item) => item.id === eventId);
  if (duplicate) {
    return {
      events: existing,
      createdEvent: duplicate,
      deduplicated: true,
    };
  }

  const createdEvent: OfflineQueueEvent = {
    id: eventId,
    type: input.type,
    payload: input.payload,
    createdAt: new Date().toISOString(),
    status: 'pending',
    retryCount: 0,
    inference: input.inference,
  };

  const nextEvents = [...existing, createdEvent];
  saveOfflineQueue(nextEvents);

  return {
    events: nextEvents,
    createdEvent,
    deduplicated: false,
  };
}

export function clearOfflineQueue(): OfflineQueueEvent[] {
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.removeItem(OFFLINE_QUEUE_STORAGE_KEY);
    } catch {
      // Ignore storage access failures safely
    }
  }
  return [];
}

export function getConfiguredSyncEndpoint(): string | null {
  try {
    const env = import.meta.env as Record<string, unknown> | undefined;
    const configured =
      typeof env?.VITE_SUBLATENCY_SYNC_ENDPOINT === 'string'
        ? env.VITE_SUBLATENCY_SYNC_ENDPOINT.trim()
        : '';
    return configured.length > 0 ? configured : null;
  } catch {
    return null;
  }
}

export interface ReconcileQueueOptions {
  isBrowserOnline: () => boolean;
  isCloudModeEnabled: () => boolean;
  endpoint?: string | null;
  onUpdate?: (events: OfflineQueueEvent[], progress: ReconciliationProgress) => void;
}

export async function reconcileOfflineQueue(
  options: ReconcileQueueOptions,
): Promise<ReconciliationSummary> {
  let events = loadOfflineQueue();
  const actionable = events.filter((e) => e.status === 'pending' || e.status === 'failed');
  const configuredEndpoint =
    options.endpoint !== undefined ? options.endpoint : getConfiguredSyncEndpoint();

  if (actionable.length === 0) {
    return {
      events,
      cloudConfigured: Boolean(configuredEndpoint),
      reconciledCount: 0,
      failedCount: 0,
      pendingCount: 0,
      haltedOffline: false,
      message: 'No pending offline events to reconcile.',
    };
  }

  if (!options.isBrowserOnline() || !options.isCloudModeEnabled()) {
    return {
      events,
      cloudConfigured: Boolean(configuredEndpoint),
      reconciledCount: 0,
      failedCount: events.filter((e) => e.status === 'failed').length,
      pendingCount: actionable.length,
      haltedOffline: !options.isBrowserOnline(),
      message: !options.isBrowserOnline()
        ? 'Browser is offline — pending events retained safely in LocalStorage.'
        : 'Manual Offline Mode active — pending events retained in LocalStorage.',
    };
  }

  // Honest Backend Integrity Rule:
  // Never mark events reconciled without a real verified cloud sync destination.
  if (!configuredEndpoint) {
    return {
      events,
      cloudConfigured: false,
      reconciledCount: 0,
      failedCount: events.filter((e) => e.status === 'failed').length,
      pendingCount: actionable.length,
      haltedOffline: false,
      message:
        'Cloud delivery endpoint is not configured in this client-only environment. Pending events remain safely stored in LocalStorage.',
    };
  }

  let completed = 0;
  let reconciledCount = 0;
  let failedCount = 0;
  let haltedOffline = false;
  const total = actionable.length;

  for (const target of actionable) {
    if (!options.isBrowserOnline() || !options.isCloudModeEnabled()) {
      haltedOffline = true;
      break;
    }

    events = events.map((ev) =>
      ev.id === target.id ? { ...ev, status: 'syncing' as const, lastError: undefined } : ev,
    );
    saveOfflineQueue(events);
    options.onUpdate?.(events, {
      completed,
      total,
      currentEventId: target.id,
    });

    try {
      const response = await fetch(configuredEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': target.id,
        },
        body: JSON.stringify({
          id: target.id,
          type: target.type,
          payload: target.payload,
          createdAt: target.createdAt,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
      }

      events = events.map((ev) =>
        ev.id === target.id ? { ...ev, status: 'reconciled' as const, lastError: undefined } : ev,
      );
      reconciledCount += 1;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Network synchronization error';
      events = events.map((ev) =>
        ev.id === target.id
          ? {
              ...ev,
              status: 'failed' as const,
              retryCount: ev.retryCount + 1,
              lastError: message,
            }
          : ev,
      );
      failedCount += 1;
    }

    completed += 1;
    saveOfflineQueue(events);
    options.onUpdate?.(events, {
      completed,
      total,
      currentEventId: null,
    });
  }

  const remainingPending = events.filter(
    (e) => e.status === 'pending' || e.status === 'failed' || e.status === 'syncing',
  ).length;

  return {
    events,
    cloudConfigured: true,
    reconciledCount,
    failedCount,
    pendingCount: remainingPending,
    haltedOffline,
    message: haltedOffline
      ? 'Connectivity interrupted during sync — remaining events retained in LocalStorage.'
      : failedCount > 0
        ? `Reconciled ${reconciledCount} event(s); ${failedCount} event(s) failed and can be retried.`
        : `Reconciled ${reconciledCount} queued event(s) with cloud endpoint.`,
  };
}

export function formatQueuePayload(payload: string | VisionTelemetryPayload): string {
  if (typeof payload === 'string') return payload;
  try {
    return JSON.stringify(payload);
  } catch {
    return '[Structured telemetry]';
  }
}
