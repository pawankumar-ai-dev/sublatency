
export type EdgeMode = 'ONLINE_CLOUD' | 'OFFLINE_EDGE';

export interface SublatencyConfig {
  /** Your Sublatency API key (e.g. sub_live_...) */
  apiKey: string;

  /** Optional cloud sync endpoint */
  endpoint?: string;

  /** Maximum latency budget in milliseconds (default: 50ms) */
  latencyBudgetMs?: number;

  /** Target device architecture */
  deviceTarget?: 'ARM_NPU' | 'MOBILE_EDGE' | 'BROWSER_WASM';
}

export interface EdgeTaskInput {
  modality: 'voice' | 'vision' | 'multimodal';
  payload: string;
  metadata?: Record<string, unknown>;
}

export interface EdgeDecision {
  eventId: string;
  mode: EdgeMode;
  latencyMs: number;
  action: string;
  confidence: number;
  queuedForSync: boolean;
  timestamp: string;
}

export interface QueuedEvent {
  eventId: string;
  input: EdgeTaskInput;
  decision: EdgeDecision;
  synced: boolean;
}

export class SublatencyAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SublatencyAuthError';
  }
}

export class Sublatency {
  private readonly apiKey: string;
  private readonly endpoint: string;
  private readonly latencyBudgetMs: number;
  private readonly deviceTarget: string;

  private isOnline: boolean = true;
  private syncQueue: QueuedEvent[] = [];

  constructor(config: SublatencyConfig) {
    if (!config.apiKey || !config.apiKey.startsWith('sub_')) {
      throw new SublatencyAuthError(
        '401 Unauthorized: Invalid or missing Sublatency API key. Expected format: sub_live_...'
      );
    }

    this.apiKey = config.apiKey;
    this.endpoint = config.endpoint ?? 'https://sublatency.ai';
    this.latencyBudgetMs = config.latencyBudgetMs ?? 50;
    this.deviceTarget = config.deviceTarget ?? 'ARM_NPU';
  }

  /** Set or simulate network connectivity state */
  public setConnectivity(online: boolean): void {
    this.isOnline = online;
  }

  /** Execute local voice or vision processing */
  public async run(input: EdgeTaskInput): Promise<EdgeDecision> {
    const start = performance.now();

    const eventId = `evt_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2, 7)}`;

    const mode: EdgeMode = this.isOnline
      ? 'ONLINE_CLOUD'
      : 'OFFLINE_EDGE';

    const action = this.inferLocalEdgeAction(input);

    const latencyMs = Number(
      Math.max(0.1, performance.now() - start).toFixed(2)
    );

    const decision: EdgeDecision = {
      eventId,
      mode,
      latencyMs,
      action,
      confidence: mode === 'OFFLINE_EDGE' ? 0.94 : 0.99,
      queuedForSync: !this.isOnline,
      timestamp: new Date().toISOString(),
    };

    if (!this.isOnline) {
      this.syncQueue.push({
        eventId,
        input,
        decision,
        synced: false,
      });
    }

    return decision;
  }

  /** Process queued events when connectivity returns */
  public async flushSyncQueue(): Promise<{
    syncedCount: number;
    endpoint: string;
  }> {
    if (!this.isOnline) {
      return {
        syncedCount: 0,
        endpoint: this.endpoint,
      };
    }

    const pending = this.syncQueue.filter(
      (item) => !item.synced
    );

    for (const item of pending) {
      item.synced = true;
    }

    this.syncQueue = [];

    return {
      syncedCount: pending.length,
      endpoint: this.endpoint,
    };
  }

  /** Inspect current offline queue size */
  public getPendingQueueCount(): number {
    return this.syncQueue.filter(
      (item) => !item.synced
    ).length;
  }

  private inferLocalEdgeAction(input: EdgeTaskInput): string {
    const text = input.payload.toLowerCase();

    if (input.modality === 'vision') {
      if (
        text.includes('blight') ||
        text.includes('disease') ||
        text.includes('pest')
      ) {
        return 'EDGE_VISION_DIAGNOSIS: CROP_STRESS_DETECTED_APPLY_TREATMENT';
      }

      if (
        text.includes('obstacle') ||
        text.includes('person')
      ) {
        return 'EDGE_VISION_SAFETY: HALT_AND_REROUTE';
      }

      return 'EDGE_VISION_INFERENCE: FRAME_CLASSIFIED_LOCALLY';
    }

    return `EDGE_VOICE_INTENT: EXECUTED_ON_${this.deviceTarget}`;
  }
}

export default Sublatency;
