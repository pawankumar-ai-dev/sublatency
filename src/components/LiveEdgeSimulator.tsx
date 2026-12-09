import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SAMPLE_INPUTS, type NetworkMode, type SampleInputItem } from '../data/sublatency';
import {
  runLocalInference,
  type EdgeInferenceResult,
  type EdgeInputType,
} from '../engine/edgeRuntime';
import {
  checkCloudAvailability,
  getBrowserOnlineStatus,
  resolveExecutionDecision,
  subscribeToBrowserNetwork,
} from '../engine/networkMonitor';
import {
  clearOfflineQueue,
  enqueueOfflineEvent,
  formatQueuePayload,
  getConfiguredSyncEndpoint,
  loadOfflineQueue,
  reconcileOfflineQueue,
  type OfflineQueueEvent,
  type ReconciliationProgress,
} from '../engine/offlineQueue';
import { NetworkSelector } from './NetworkSelector';
import { SampleInputChips } from './SampleInputChips';
import { TelemetryPanel } from './TelemetryPanel';
import { OfflineSyncQueue, type SyncStatus } from './OfflineSyncQueue';
import { JsonPreview } from './JsonPreview';

function deriveSyncStatus(events: OfflineQueueEvent[], isSyncing: boolean): SyncStatus {
  if (isSyncing) return 'syncing';
  if (events.length === 0) return 'idle';
  if (events.some((e) => e.status === 'failed')) return 'failed';
  if (events.some((e) => e.status === 'pending' || e.status === 'syncing')) return 'pending';
  if (events.some((e) => e.status === 'reconciled')) return 'reconciled';
  return 'idle';
}

export function LiveEdgeSimulator() {
  const initialEvents = useMemo(() => loadOfflineQueue(), []);
  const latestRestored =
    initialEvents.length > 0 ? initialEvents[initialEvents.length - 1] : null;

  const [browserOnline, setBrowserOnline] = useState<boolean>(() => getBrowserOnlineStatus());
  const [manualOfflineMode, setManualOfflineMode] = useState<boolean>(false);

  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(SAMPLE_INPUTS[0].id);
  const [inputType, setInputType] = useState<EdgeInputType>('text');
  const [inputValue, setInputValue] = useState<string>(
    latestRestored ? formatQueuePayload(latestRestored.payload) : SAMPLE_INPUTS[0].prompt,
  );
  const [lastExecutedPayload, setLastExecutedPayload] = useState<string>(
    latestRestored ? formatQueuePayload(latestRestored.payload) : '',
  );
  const [lastInference, setLastInference] = useState<EdgeInferenceResult | null>(
    latestRestored?.inference ?? null,
  );
  const [runCount, setRunCount] = useState<number>(initialEvents.length);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [runtimeError, setRuntimeError] = useState<string | null>(null);

  const [queueEvents, setQueueEvents] = useState<OfflineQueueEvent[]>(initialEvents);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncProgress, setSyncProgress] = useState<ReconciliationProgress | null>(null);
  const [syncMessage, setSyncMessage] = useState<string>(() => {
    const pendingCount = initialEvents.filter(
      (e) => e.status === 'pending' || e.status === 'failed',
    ).length;
    if (pendingCount > 0) {
      return `Restored ${pendingCount} pending event(s) from sublatency_offline_queue.`;
    }
    return 'No queued offline events.';
  });

  const browserOnlineRef = useRef<boolean>(browserOnline);
  const manualOfflineRef = useRef<boolean>(manualOfflineMode);
  const isMountedRef = useRef<boolean>(true);
  const reconcilingRef = useRef<boolean>(false);

  useEffect(() => {
    browserOnlineRef.current = browserOnline;
  }, [browserOnline]);

  useEffect(() => {
    manualOfflineRef.current = manualOfflineMode;
  }, [manualOfflineMode]);

  const runReconciliation = useCallback(async () => {
    if (reconcilingRef.current) return;
    const current = loadOfflineQueue();
    const hasPending = current.some((e) => e.status === 'pending' || e.status === 'failed');
    if (!hasPending) return;

    reconcilingRef.current = true;
    setIsSyncing(true);

    try {
      const summary = await reconcileOfflineQueue({
        isBrowserOnline: () => getBrowserOnlineStatus() && browserOnlineRef.current,
        isCloudModeEnabled: () => !manualOfflineRef.current,
        onUpdate: (updatedEvents, progress) => {
          if (!isMountedRef.current) return;
          setQueueEvents(updatedEvents);
          setSyncProgress(progress);
        },
      });

      if (!isMountedRef.current) return;
      setQueueEvents(summary.events);
      setSyncMessage(summary.message);
      setSyncProgress(null);
    } finally {
      reconcilingRef.current = false;
      if (isMountedRef.current) {
        setIsSyncing(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    const initialOnline = getBrowserOnlineStatus();
    setBrowserOnline(initialOnline);
    browserOnlineRef.current = initialOnline;

    const unsubscribe = subscribeToBrowserNetwork((online) => {
      if (!isMountedRef.current) return;
      browserOnlineRef.current = online;
      setBrowserOnline(online);

      if (!online) {
        setRuntimeError(
          'Browser disconnected — execution automatically switched to Local Browser Edge Engine.',
        );
        const pending = loadOfflineQueue().filter(
          (e) => e.status === 'pending' || e.status === 'failed',
        ).length;
        if (pending > 0) {
          setSyncMessage(
            `Network offline — ${pending} pending event(s) safely persisted in LocalStorage.`,
          );
        }
      } else {
        setRuntimeError(null);
        if (!manualOfflineRef.current) {
          void runReconciliation();
        }
      }
    });

    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, [runReconciliation]);

  const decision = useMemo(
    () => resolveExecutionDecision(browserOnline, manualOfflineMode),
    [browserOnline, manualOfflineMode],
  );

  const handleSelectMode = (nextMode: NetworkMode) => {
    const nextManualOffline = nextMode === 'offline';
    setManualOfflineMode(nextManualOffline);
    manualOfflineRef.current = nextManualOffline;

    if (nextManualOffline) {
      setRuntimeError(null);
      const pending = queueEvents.filter(
        (e) => e.status === 'pending' || e.status === 'failed',
      ).length;
      if (pending > 0) {
        setSyncMessage(
          `Offline Mode active — ${pending} pending event(s) retained in LocalStorage.`,
        );
      }
    } else if (getBrowserOnlineStatus()) {
      setRuntimeError(null);
      void runReconciliation();
    } else {
      setRuntimeError(
        'Cannot activate Cloud Mode while browser network is offline; Local Browser Edge Engine remains active.',
      );
    }
  };

  const handleSelectSample = (sample: SampleInputItem) => {
    setSelectedSampleId(sample.id);
    setInputValue(sample.prompt);
    setInputType(
      sample.modality === 'voice'
        ? 'voice'
        : sample.modality === 'vision'
          ? 'vision'
          : 'text',
    );
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const matchingSample = SAMPLE_INPUTS.find((s) => s.prompt === value);
    setSelectedSampleId(matchingSample ? matchingSample.id : null);
  };

  const executeLocalAndPersist = (rawPayload: string, type: EdgeInputType, notice?: string) => {
    const telemetryObj =
      type === 'vision' && rawPayload.trim().startsWith('{') ? rawPayload.trim() : undefined;

    const result = runLocalInference({
      inputType: type,
      text: rawPayload,
      telemetry: telemetryObj,
      offline: true,
      executionMode: 'LOCAL_EDGE',
    });

    let storedPayload: string | Record<string, unknown> = rawPayload;
    if (type === 'vision' && rawPayload.trim().startsWith('{')) {
      try {
        const parsed: unknown = JSON.parse(rawPayload.trim());
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          storedPayload = parsed as Record<string, unknown>;
        }
      } catch {
        storedPayload = rawPayload;
      }
    }

    const { events } = enqueueOfflineEvent({
      type,
      payload: storedPayload,
      inference: result,
    });

    setQueueEvents(events);
    setLastExecutedPayload(rawPayload);
    setLastInference(result);
    setRunCount((prev) => prev + 1);
    setRuntimeError(notice ?? null);

    const pendingCount = events.filter(
      (e) => e.status === 'pending' || e.status === 'failed',
    ).length;
    setSyncMessage(
      `Saved event to LocalStorage (${pendingCount} pending in sublatency_offline_queue).`,
    );
  };

  const handleRunSimulation = async (override?: { value?: string; inputType?: EdgeInputType }) => {
    const raw = (override?.value ?? inputValue).trim();
    if (!raw) return;

    const activeType = override?.inputType ?? inputType;
    const currentlyOnline = getBrowserOnlineStatus();
    if (currentlyOnline !== browserOnline) {
      setBrowserOnline(currentlyOnline);
      browserOnlineRef.current = currentlyOnline;
    }

    const useLocalEngine = !currentlyOnline || manualOfflineMode;

    setIsRunning(true);
    setRuntimeError(null);

    try {
      if (useLocalEngine) {
        executeLocalAndPersist(raw, activeType);
        return;
      }

      // Cloud Mode selected while browser reports online:
      // Validate endpoint configuration and availability without inventing fake endpoints.
      const syncEndpoint = getConfiguredSyncEndpoint();
      const health = await checkCloudAvailability();

      if (!getBrowserOnlineStatus()) {
        setBrowserOnline(false);
        browserOnlineRef.current = false;
        executeLocalAndPersist(
          raw,
          activeType,
          'Device went offline during request — routed gracefully to Local Browser Edge Engine and queued in LocalStorage.',
        );
        return;
      }

      if (!syncEndpoint) {
        const fallbackResult = runLocalInference({
          inputType: activeType,
          text: raw,
          telemetry:
            activeType === 'vision' && raw.trim().startsWith('{') ? raw.trim() : undefined,
          offline: false,
          executionMode: 'LOCAL_EDGE',
        });

        setLastExecutedPayload(raw);
        setLastInference(fallbackResult);
        setRunCount((prev) => prev + 1);
        setRuntimeError(
          `${health.message} Executed via Local Browser Edge Engine fallback.`,
        );
        return;
      }

      const response = await fetch(syncEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: activeType,
          payload: raw,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Cloud endpoint returned HTTP ${response.status}`);
      }

      const localBench = runLocalInference({
        inputType: activeType,
        text: raw,
        telemetry:
          activeType === 'vision' && raw.trim().startsWith('{') ? raw.trim() : undefined,
        offline: false,
        executionMode: 'CLOUD_MODE',
      });

      setLastExecutedPayload(raw);
      setLastInference(localBench);
      setRunCount((prev) => prev + 1);
      setRuntimeError(null);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Cloud request failed';
      executeLocalAndPersist(
        raw,
        activeType,
        `Cloud delivery failed (${reason}); routed to Local Browser Edge Engine and queued in LocalStorage.`,
      );
    } finally {
      if (isMountedRef.current) {
        setIsRunning(false);
      }
    }
  };

  const handleReset = () => {
    const cleared = clearOfflineQueue();
    setQueueEvents(cleared);
    setIsRunning(false);
    setIsSyncing(false);
    setSyncProgress(null);
    setSyncMessage('Offline queue cleared from LocalStorage.');
    setRuntimeError(null);
    setSelectedSampleId(SAMPLE_INPUTS[0].id);
    setInputType('text');
    setInputValue(SAMPLE_INPUTS[0].prompt);
    setLastExecutedPayload('');
    setLastInference(null);
    setRunCount(0);
  };

  const syncStatus = deriveSyncStatus(queueEvents, isSyncing);
  const pendingCount = queueEvents.filter(
    (e) => e.status === 'pending' || e.status === 'syncing' || e.status === 'failed',
  ).length;
  const reconciledCount = queueEvents.filter((e) => e.status === 'reconciled').length;
  const failedCount = queueEvents.filter((e) => e.status === 'failed').length;

  const jsonOutput: Record<string, unknown> = {
    network: {
      browserOnline,
      manualOfflineMode,
      executionMode: decision.effectiveExecutionMode,
    },
    runtime: {
      engine:
        decision.effectiveExecutionMode === 'LOCAL_EDGE'
          ? 'Local Browser Edge Engine'
          : decision.cloudEndpointConfigured
            ? 'Cloud Mode'
            : 'Local Browser Edge Engine (Cloud Endpoint Unconfigured)',
      status: isRunning ? 'processing' : 'active',
      ...(runtimeError ? { notice: runtimeError } : {}),
    },
    inference: lastInference
      ? {
          intent: lastInference.intent,
          inputType: lastInference.inputType,
          detectedKeywords: lastInference.detectedKeywords,
          confidence: lastInference.confidence,
          action: lastInference.action,
          insight: lastInference.insight,
          timestamp: lastInference.timestamp,
          executionTimeMs: lastInference.executionTimeMs,
          offline: lastInference.offline,
        }
      : {
          intent: null,
          inputType,
          executionTimeMs: null,
          offline: decision.effectiveExecutionMode === 'LOCAL_EDGE',
        },
    sync: {
      status: syncStatus,
      pendingEvents: pendingCount,
      reconciledEvents: reconciledCount,
      failedEvents: failedCount,
      cloudConfigured: decision.cloudEndpointConfigured,
      ...(syncProgress ? { progress: syncProgress } : {}),
      message: syncMessage,
      ...(queueEvents.length > 0
        ? {
            events: queueEvents.slice(-5).map((ev) => ({
              id: ev.id,
              type: ev.type,
              status: ev.status,
              retryCount: ev.retryCount,
              createdAt: ev.createdAt,
            })),
          }
        : {}),
    },
  };

  return (
    <section
      id="simulator"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F0F0F0] bg-[#FAFAFA]/50"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#71717A] tracking-tight mb-2">
              REAL-TIME EDGE RUNTIME · LOCAL BROWSER ENGINE
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Live Edge Simulator
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
              Experience how an AI agent continues operating locally when cloud connectivity drops.
              Disconnect your real network or enable Offline Mode to run deterministic intent
              inference and persist events in LocalStorage.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-7 space-y-6">
          <NetworkSelector
            manualOfflineMode={manualOfflineMode}
            decision={decision}
            onSelectMode={handleSelectMode}
            isSyncing={isSyncing}
            lastLocalExecutionMs={lastInference?.executionTimeMs ?? null}
          />

          {runtimeError && (
            <div
              role="status"
              className="text-xs font-mono text-[#0A0A0A] bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg px-3.5 py-2.5"
            >
              {runtimeError}
            </div>
          )}

          <div className="border-t border-[#F0F0F0] pt-6">
            <SampleInputChips
              selectedSampleId={selectedSampleId}
              inputValue={inputValue}
              inputType={inputType}
              onSelectSample={handleSelectSample}
              onSelectInputType={setInputType}
              onInputChange={handleInputChange}
              onRunSimulation={handleRunSimulation}
              isRunning={isRunning}
              isLocalMode={decision.effectiveExecutionMode === 'LOCAL_EDGE'}
            />
          </div>

          <div className="border-t border-[#F0F0F0] pt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
              <TelemetryPanel
                decision={decision}
                lastExecutionCount={runCount}
                lastExecutedPayload={lastExecutedPayload}
                lastInference={lastInference}
              />
              <OfflineSyncQueue
                decision={decision}
                syncStatus={syncStatus}
                syncMessage={syncMessage}
                syncProgress={syncProgress}
                queueEvents={queueEvents}
                onRetrySync={() => void runReconciliation()}
                onReset={handleReset}
              />
            </div>

            <div className="lg:col-span-6">
              <JsonPreview data={jsonOutput} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
