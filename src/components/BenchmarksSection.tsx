import { useState } from 'react';
import { BENCHMARK_ENTRIES } from '../data/sublatency';

type BenchmarkFilter = 'all' | 'cloud' | 'edge';

export function BenchmarksSection() {
  const [filter, setFilter] = useState<BenchmarkFilter>('all');

  const filteredEntries = BENCHMARK_ENTRIES.filter((entry) => {
    if (filter === 'cloud') return entry.executionType === 'Cloud Execution';
    if (filter === 'edge') return entry.executionType === 'Local Edge Execution';
    return true;
  });

  return (
    <section id="benchmarks" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F0F0F0]">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#71717A] tracking-tight mb-2">
              ILLUSTRATIVE SIMULATION REFERENCE · HARDWARE BENCHMARKS PENDING
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              Measure the Difference
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
              Comparison structure for cloud versus local edge execution paths. Current values
              reflect illustrative simulator defaults rather than independently verified device
              measurements.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter benchmark comparison mode"
            className="inline-flex items-center p-1 bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg self-start"
          >
            {(
              [
                { id: 'all', label: 'All Modes' },
                { id: 'cloud', label: 'Cloud' },
                { id: 'edge', label: 'Local Edge' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#0A0A0A] border border-[#E5E7EB]'
                    : 'text-[#52525B] hover:text-[#0A0A0A] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEntries.map((entry) => (
            <div
              key={entry.id}
              className="bg-white border border-[#E5E7EB] rounded-xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#F0F0F0]">
                <div>
                  <div className="text-xs font-mono text-[#71717A]">
                    Illustrative Simulator Reference
                  </div>
                  <h3 className="text-base font-semibold text-[#0A0A0A] mt-0.5">
                    {entry.executionType}
                  </h3>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-[#71717A]">Illustrative Latency</div>
                  <div className="font-mono text-2xl font-semibold text-[#0A0A0A] tabular-nums">
                    {entry.illustrativeLatency}
                  </div>
                </div>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-[#71717A]">Target Route</dt>
                  <dd className="mt-0.5 font-medium text-[#0A0A0A]">{entry.route}</dd>
                </div>
                <div>
                  <dt className="text-[#71717A]">Network Conditions</dt>
                  <dd className="mt-0.5 font-medium text-[#0A0A0A]">{entry.networkCondition}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Structured Verified Benchmark Schema Table */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E5E7EB] bg-[#F9FAFB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#0A0A0A]">
                Verified Hardware Benchmark Schema
              </h3>
              <p className="text-xs text-[#71717A]">
                Structured telemetry schema prepared for reproducible ARM and mobile benchmark runs
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#52525B]">
              Demo placeholders · 0 verified captures
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="border-b border-[#E5E7EB] text-[11px] font-mono text-[#71717A] bg-white">
                  <th className="py-3 px-4 font-medium">Device model</th>
                  <th className="py-3 px-4 font-medium">Runtime</th>
                  <th className="py-3 px-4 font-medium">Model</th>
                  <th className="py-3 px-4 font-medium">Input size</th>
                  <th className="py-3 px-4 font-medium">Network conditions</th>
                  <th className="py-3 px-4 font-medium">Methodology</th>
                  <th className="py-3 px-4 font-medium text-right">P50 / P95</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F0F0F0] text-xs text-[#52525B]">
                {filteredEntries.map((entry) => (
                  <tr key={`${entry.id}-row`} className="hover:bg-[#F9FAFB] transition-colors">
                    <td className="py-3.5 px-4 text-[#0A0A0A]">{entry.deviceModel}</td>
                    <td className="py-3.5 px-4 font-mono">{entry.runtime}</td>
                    <td className="py-3.5 px-4">{entry.model}</td>
                    <td className="py-3.5 px-4 font-mono">{entry.inputSize}</td>
                    <td className="py-3.5 px-4">{entry.networkCondition}</td>
                    <td className="py-3.5 px-4">{entry.methodology}</td>
                    <td className="py-3.5 px-4 font-mono text-right tabular-nums text-[#0A0A0A]">
                      {entry.p50P95}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
