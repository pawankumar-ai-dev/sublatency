import { Wifi, WifiOff } from 'lucide-react';
import type { NetworkMode } from '../data/sublatency';
import type { NetworkExecutionDecision } from '../engine/networkMonitor';

interface NetworkSelectorProps {
  manualOfflineMode: boolean;
  decision: NetworkExecutionDecision;
  onSelectMode: (mode: NetworkMode) => void;
  isSyncing: boolean;
  lastLocalExecutionMs: number | null;
}

export function NetworkSelector({
  manualOfflineMode,
  decision,
  onSelectMode,
  isSyncing,
  lastLocalExecutionMs,
}: NetworkSelectorProps) {
  const { browserOnline, effectiveExecutionMode, networkBadgeLabel, executionBadgeLabel } = decision;

  const cards: Array<{
    id: NetworkMode;
    title: string;
    metricLabel: string;
    conditionLabel: string;
    statusText: string;
    routeText: string;
    isSelected: boolean;
    disabledLook: boolean;
  }> = [
    {
      id: 'cloud',
      title: 'Cloud Mode',
      metricLabel: !browserOnline
        ? 'Offline'
        : decision.cloudEndpointConfigured
          ? 'Endpoint Ready'
          : 'Client Fallback',
      conditionLabel: browserOnline ? 'Browser Online' : 'Browser Disconnected',
      statusText: !browserOnline
        ? 'AUTO_FALLBACK_LOCAL'
        : decision.cloudEndpointConfigured
          ? 'CLOUD_CONFIGURED'
          : 'LOCAL_FALLBACK_ONLY',
      routeText: !browserOnline
        ? 'Unavailable offline · Routed to Local Browser Edge Engine'
        : decision.cloudEndpointConfigured
          ? 'Remote Cloud Endpoint (with local offline fallback)'
          : 'No remote endpoint configured · Uses local engine fallback',
      isSelected: effectiveExecutionMode === 'CLOUD_MODE',
      disabledLook: !browserOnline,
    },
    {
      id: 'offline',
      title: 'Offline Mode',
      metricLabel:
        lastLocalExecutionMs !== null ? `${lastLocalExecutionMs}ms` : 'Local Runtime',
      conditionLabel: browserOnline ? 'Forced Local Execution' : '0 kbps / Disconnected',
      statusText: 'LOCAL_EDGE_EXECUTION',
      routeText:
        'Executes deterministically in browser and persists events to sublatency_offline_queue',
      isSelected: effectiveExecutionMode === 'LOCAL_EDGE',
      disabledLook: false,
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] font-mono text-[11px] text-[#0A0A0A]">
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${
                browserOnline ? 'bg-[#0A0A0A]' : 'border border-[#0A0A0A] bg-white'
              }`}
            />
            {networkBadgeLabel}
          </span>

          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] font-mono text-[11px] text-[#0A0A0A]">
            {executionBadgeLabel}
          </span>
        </div>

        <span className="text-[11px] font-mono text-[#71717A]">
          {manualOfflineMode
            ? 'Manual Offline Mode forced'
            : browserOnline
              ? 'Auto-fallback active on disconnect'
              : 'Auto-switched to Local Engine'}
        </span>
      </div>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        role="radiogroup"
        aria-label="Execution network mode"
      >
        {cards.map((card) => {
          const Icon = card.id === 'cloud' ? Wifi : WifiOff;

          return (
            <button
              key={card.id}
              type="button"
              role="radio"
              aria-checked={card.isSelected}
              onClick={() => onSelectMode(card.id)}
              className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                card.isSelected
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                  : card.disabledLook
                    ? 'bg-[#FAFAFA] text-[#71717A] border-[#E5E7EB] hover:border-[#D4D4D8]'
                    : 'bg-white text-[#0A0A0A] border-[#E5E7EB] hover:bg-[#F9FAFB] hover:border-[#D4D4D8]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      card.isSelected ? 'text-white' : 'text-[#52525B]'
                    }`}
                  />
                  <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                    {card.title}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs tabular-nums whitespace-nowrap ${
                    card.isSelected ? 'text-[#D4D4D8]' : 'text-[#52525B]'
                  }`}
                >
                  {card.metricLabel}
                </span>
              </div>

              <div
                className={`mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${
                  card.isSelected ? 'text-[#D4D4D8]' : 'text-[#71717A]'
                }`}
              >
                <span>{card.conditionLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{card.statusText}</span>
              </div>

              <p
                className={`mt-2 text-xs leading-relaxed ${
                  card.isSelected ? 'text-[#E4E4E7]' : 'text-[#52525B]'
                }`}
              >
                {card.routeText}
              </p>

              {card.id === 'cloud' && isSyncing && (
                <p className="mt-2 text-[11px] font-mono text-[#E4E4E7]">
                  Reconciling offline queue...
                </p>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
