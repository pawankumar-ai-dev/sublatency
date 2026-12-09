import { Wifi, WifiOff } from 'lucide-react';
import { NETWORK_MODES, type NetworkMode } from '../data/sublatency';

interface NetworkSelectorProps {
  mode: NetworkMode;
  onSelectMode: (mode: NetworkMode) => void;
  isSyncing: boolean;
}

export function NetworkSelector({ mode, onSelectMode, isSyncing }: NetworkSelectorProps) {
  const modes: NetworkMode[] = ['cloud', 'offline'];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#52525B]">
          Network Condition (Simulated)
        </span>
        <span className="text-[11px] font-mono text-[#71717A]">
          Illustrative examples, not measured benchmarks
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Simulated network condition">
        {modes.map((modeKey) => {
          const config = NETWORK_MODES[modeKey];
          const isSelected = mode === modeKey;
          const Icon = modeKey === 'cloud' ? Wifi : WifiOff;

          return (
            <button
              key={modeKey}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectMode(modeKey)}
              className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                isSelected
                  ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                  : 'bg-white text-[#0A0A0A] border-[#E5E7EB] hover:bg-[#F9FAFB] hover:border-[#D4D4D8]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-white' : 'text-[#52525B]'
                    }`}
                  />
                  <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                    {config.title}
                  </span>
                </div>
                <span
                  className={`font-mono text-xs tabular-nums whitespace-nowrap ${
                    isSelected ? 'text-[#D4D4D8]' : 'text-[#52525B]'
                  }`}
                >
                  {config.latencyDisplay}
                </span>
              </div>

              <div
                className={`mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${
                  isSelected ? 'text-[#D4D4D8]' : 'text-[#71717A]'
                }`}
              >
                <span>{config.conditionLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{config.status}</span>
              </div>

              <p
                className={`mt-2 text-xs leading-relaxed ${
                  isSelected ? 'text-[#E4E4E7]' : 'text-[#52525B]'
                }`}
              >
                Route: {config.route}
              </p>

              {modeKey === 'cloud' && isSyncing && (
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
