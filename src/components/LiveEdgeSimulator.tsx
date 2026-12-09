import { useEffect, useRef, useState } from 'react';
import { NETWORK_MODES, SAMPLE_INPUTS, type NetworkMode, type SampleInputItem } from '../data/sublatency';
import { NetworkSelector } from './NetworkSelector';
import { SampleInputChips } from './SampleInputChips';
import { TelemetryPanel } from './TelemetryPanel';
import { OfflineSyncQueue, type QueuedEvent, type SyncStatus } from './OfflineSyncQueue';
import { JsonPreview } from './JsonPreview';

export function LiveEdgeSimulator() {
  const [mode, setMode] = useState<NetworkMode>('offline');
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(SAMPLE_INPUTS[0].id);
  const [inputValue, setInputValue] = useState<string>(SAMPLE_INPUTS[0].prompt);
  const [lastExecutedPayload, setLastExecutedPayload] = useState<string>(SAMPLE_INPUTS[0].prompt);
  const [lastModality, setLastModality] = useState<string>(SAMPLE_INPUTS[0].modality);
  const [runCount, setRunCount] = useState<number>(1);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const [pendingQueue, setPendingQueue] = useState<QueuedEvent[]>([
    {
      id: 'initial-offline-event',
      payload: SAMPLE_INPUTS[0].prompt,
      modality: SAMPLE_INPUTS[0].modality,
      timestamp: '00:00:01',
    },
  ]);
  const [syncedCount, setSyncedCount] = useState<number>(0);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('queued');

  const syncTimerRef = useRef<number | null>(null);
  const runTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
      if (runTimerRef.current) window.clearTimeout(runTimerRef.current);
    };
  }, []);

  const inferModality = (text: string, sampleId: string | null): string => {
    if (sampleId) {
      const found = SAMPLE_INPUTS.find((s) => s.id === sampleId);
      if (found && found.prompt === text) return found.modality;
    }
    const lower = text.toLowerCase();
    if (lower.includes('camera') || lower.includes('leaf') || lower.includes('crop') || lower.includes('image')) {
      return 'vision';
    }
    if (lower.includes('obstacle') || lower.includes('stop') || lower.includes('1.2m') || lower.includes('telemetry')) {
      return 'robotics';
    }
    return 'voice';
  };

  const formatTime = () => {
    const now = new Date();
    return now.toTimeString().slice(0, 8);
  };

  const handleSelectMode = (nextMode: NetworkMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);

    if (syncTimerRef.current) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }

    if (nextMode === 'cloud' && pendingQueue.length > 0) {
      const itemsToSync = pendingQueue.length;
      setSyncStatus('syncing');
      syncTimerRef.current = window.setTimeout(() => {
        setPendingQueue([]);
        setSyncedCount((prev) => prev + itemsToSync);
        setSyncStatus('synced');
      }, 750);
    } else if (nextMode === 'offline' && pendingQueue.length > 0) {
      setSyncStatus('queued');
    } else if (nextMode === 'cloud' && pendingQueue.length === 0 && syncedCount > 0) {
      setSyncStatus('synced');
    } else {
      setSyncStatus('idle');
    }
  };

  const handleSelectSample = (sample: SampleInputItem) => {
    setSelectedSampleId(sample.id);
    setInputValue(sample.prompt);
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const matchingSample = SAMPLE_INPUTS.find((s) => s.prompt === value);
    setSelectedSampleId(matchingSample ? matchingSample.id : null);
  };

  const handleRunSimulation = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    if (runTimerRef.current) {
      window.clearTimeout(runTimerRef.current);
    }

    setIsRunning(true);
    const modality = inferModality(trimmed, selectedSampleId);

    const simulatedDelay = mode === 'offline' ? 120 : 320;
    runTimerRef.current = window.setTimeout(() => {
      setLastExecutedPayload(trimmed);
      setLastModality(modality);
      setRunCount((prev) => prev + 1);

      if (mode === 'offline') {
        const newEvent: QueuedEvent = {
          id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          payload: trimmed,
          modality,
          timestamp: formatTime(),
        };
        setPendingQueue((prev) => [...prev, newEvent]);
        setSyncStatus('queued');
      } else {
        setSyncedCount((prev) => prev + 1);
        setSyncStatus('synced');
      }

      setIsRunning(false);
    }, simulatedDelay);
  };

  const handleReset = () => {
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    if (runTimerRef.current) window.clearTimeout(runTimerRef.current);
    setIsRunning(false);
    setMode('offline');
    setSelectedSampleId(SAMPLE_INPUTS[0].id);
    setInputValue(SAMPLE_INPUTS[0].prompt);
    setLastExecutedPayload(SAMPLE_INPUTS[0].prompt);
    setLastModality(SAMPLE_INPUTS[0].modality);
    setRunCount(0);
    setPendingQueue([]);
    setSyncedCount(0);
    setSyncStatus('idle');
  };

  const modeConfig = NETWORK_MODES[mode];

  const jsonOutput = {
    agent: 'sublatency',
    network: mode,
    execution: modeConfig.executionKey,
    runtime: modeConfig.runtimeKey,
    latency_ms: modeConfig.latencyMs,
    status: modeConfig.status,
    input: {
      modality: lastModality,
      payload: lastExecutedPayload,
    },
    sync: {
      status: syncStatus,
      pending_events: pendingQueue.length,
      synced_events: syncedCount,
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
              INTERACTIVE SIMULATION · ILLUSTRATIVE METRICS
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Live Edge Simulator
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
              Experience how an AI agent can continue operating when cloud connectivity becomes
              unreliable. Toggle network states, run multimodal prompts, and watch offline queue
              reconciliation in real time.
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-7 space-y-6">
          <NetworkSelector
            mode={mode}
            onSelectMode={handleSelectMode}
            isSyncing={syncStatus === 'syncing'}
          />

          <div className="border-t border-[#F0F0F0] pt-6">
            <SampleInputChips
              selectedSampleId={selectedSampleId}
              inputValue={inputValue}
              onSelectSample={handleSelectSample}
              onInputChange={handleInputChange}
              onRunSimulation={handleRunSimulation}
              isRunning={isRunning}
            />
          </div>

          <div className="border-t border-[#F0F0F0] pt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-between">
              <TelemetryPanel
                mode={mode}
                lastExecutionCount={runCount}
                lastExecutedPayload={lastExecutedPayload}
              />
              <OfflineSyncQueue
                mode={mode}
                syncStatus={syncStatus}
                pendingQueue={pendingQueue}
                syncedCount={syncedCount}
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
