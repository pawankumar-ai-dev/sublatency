import { NETWORK_MODES, type NetworkMode } from '../data/sublatency';

interface TelemetryPanelProps {
  mode: NetworkMode;
  lastExecutionCount: number;
  lastExecutedPayload: string;
}

export function TelemetryPanel({
  mode,
  lastExecutionCount,
  lastExecutedPayload,
}: TelemetryPanelProps) {
  const config = NETWORK_MODES[mode];

  const rows = [
    { label: 'Route', value: config.route, mono: false },
    { label: 'Illustrative latency', value: config.latencyDisplay, mono: true },
    { label: 'Status', value: config.status, mono: true },
    { label: 'Execution', value: config.executionLabel, mono: false },
  ];

  return (
    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
        <h3 className="text-sm font-semibold text-[#0A0A0A]">Live Telemetry</h3>
        <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
          Simulated runs: {lastExecutionCount}
        </span>
      </div>

      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {rows.map((row) => (
          <div key={row.label} className="bg-white border border-[#E5E7EB] rounded-lg px-3.5 py-2.5">
            <dt className="text-[11px] text-[#71717A]">{row.label}</dt>
            <dd
              className={`mt-1 text-sm font-medium text-[#0A0A0A] truncate ${
                row.mono ? 'font-mono tabular-nums' : ''
              }`}
              title={row.value}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="pt-1 text-xs text-[#52525B] flex items-center justify-between gap-3">
        <span className="text-[#71717A] shrink-0">Active payload:</span>
        <span className="font-mono text-[#0A0A0A] truncate">
          {lastExecutedPayload || 'Awaiting simulation'}
        </span>
      </div>
    </div>
  );
}
