import { Play } from 'lucide-react';
import { SAMPLE_INPUTS, type SampleInputItem } from '../data/sublatency';

interface SampleInputChipsProps {
  selectedSampleId: string | null;
  inputValue: string;
  onSelectSample: (sample: SampleInputItem) => void;
  onInputChange: (value: string) => void;
  onRunSimulation: () => void;
  isRunning: boolean;
}

export function SampleInputChips({
  selectedSampleId,
  inputValue,
  onSelectSample,
  onInputChange,
  onRunSimulation,
  isRunning,
}: SampleInputChipsProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <span className="block text-xs font-medium text-[#52525B]">
          Multimodal Sample Inputs
        </span>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {SAMPLE_INPUTS.map((sample) => {
            const isActive = selectedSampleId === sample.id && inputValue === sample.prompt;
            return (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                className={`text-left p-3 rounded-lg border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                  isActive
                    ? 'bg-[#F3F4F6] border-[#0A0A0A] text-[#0A0A0A]'
                    : 'bg-white border-[#E5E7EB] text-[#52525B] hover:bg-[#F9FAFB] hover:border-[#D4D4D8]'
                }`}
              >
                <span className="block font-mono text-[11px] font-medium text-[#0A0A0A] tracking-tight">
                  {sample.category}
                </span>
                <span className="mt-1 block text-xs text-[#52525B] line-clamp-2 leading-snug">
                  “{sample.prompt}”
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onRunSimulation();
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <label htmlFor="simulator-custom-input" className="sr-only">
          Agent prompt or multimodal event payload
        </label>
        <input
          id="simulator-custom-input"
          type="text"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder="Enter custom agent voice, vision, or telemetry instruction..."
          className="flex-1 min-w-0 px-3.5 py-2.5 text-sm text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-lg placeholder:text-[#71717A] focus:outline-none focus:border-[#0A0A0A] transition-colors"
        />
        <button
          type="submit"
          disabled={!inputValue.trim() || isRunning}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0A0A0A] rounded-lg hover:bg-[#27272A] disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{isRunning ? 'Simulating...' : 'Run Simulation'}</span>
        </button>
      </form>
    </div>
  );
}
