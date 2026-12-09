import type { EdgeInferenceResult } from '../engine/edgeRuntime';
import type { NetworkExecutionDecision } from '../engine/networkMonitor';

interface TelemetryPanelProps {
  decision: NetworkExecutionDecision;
  lastExecutionCount: number;
  lastExecutedPayload: string;
  lastInference: EdgeInferenceResult | null;
}

export function TelemetryPanel({
  decision,
  lastExecutionCount,
  lastExecutedPayload,
  lastInference,
}: TelemetryPanelProps) {
  const engineLabel =
    decision.effectiveExecutionMode === 'LOCAL_EDGE'
      ? 'Local Browser Edge Engine'
      : decision.cloudEndpointConfigured
        ? 'Cloud Mode'
        : 'Cloud Mode (Local Fallback)';

  const latencyValue =
    lastInference !== null ? `${lastInference.executionTimeMs} ms` : 'Awaiting run';

  const intentValue =
    lastInference !== null
      ? `${lastInference.intent} (${lastInference.confidence})`
      : 'Awaiting run';

  const actionValue = lastInference !== null ? lastInference.action : 'IDLE';

  const rows = [
    { label: 'Engine', value: engineLabel, mono: false },
    { label: 'Measured execution', value: latencyValue, mono: true },
    { label: 'Detected intent', value: intentValue, mono: true },
    { label: 'Action', value: actionValue, mono: true },
  ];

  return (
    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
        <h3 className="text-sm font-semibold text-[#0A0A0A]">Live Telemetry</h3>
        <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
          Executions: {lastExecutionCount}
        </span>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {rows.map((row) => (
          <div key={row.label} className="bg-white border border-[#E5E7EB] rounded-lg px-3.5 py-2.5">
            <dt className="text-[11px] text-[#71717A]">{row.label}</dt>
            <dd
              className={`mt-1 text-sm font-medium text-[#0A0A0A] truncate ${
                row.mono ? 'font-mono tabular-nums text-xs sm:text-[13px]' : ''
              }`}
              title={row.value}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="space-y-1.5 pt-1 text-xs text-[#52525B]">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#71717A] shrink-0">Active payload:</span>
          <span className="font-mono text-[#0A0A0A] truncate">
            {lastExecutedPayload || 'Awaiting execution'}
          </span>
        </div>
        {lastInference?.insight && (
          <p className="text-[11px] leading-relaxed text-[#52525B] pt-1 border-t border-[#E5E7EB]">
            {lastInference.insight}
          </p>
        )}
      </div>
    </div>
  );
}
