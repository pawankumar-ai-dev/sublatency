export function ArchitectureGrid() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F0F0F0]">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A] text-balance">
            Infrastructure for AI Beyond Connectivity
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
            One intelligent execution layer designed to bridge cloud intelligence and local
            inference.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 01: Smart Network Router */}
          <article className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-[#71717A] mb-2">01. Smart Network Router</div>
              <h3 className="text-base font-semibold text-[#0A0A0A]">
                Dynamic Cloud &amp; Edge Selection
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Dynamically select between cloud models and local edge runtimes based on network
                availability, latency and execution requirements.
              </p>
            </div>

            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4">
              <svg
                viewBox="0 0 260 110"
                className="w-full h-auto text-[#0A0A0A]"
                role="img"
                aria-label="Monochrome diagram showing router branching between cloud node and local runtime node"
              >
                <rect x="8" y="40" width="66" height="30" rx="6" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
                <text x="41" y="59" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#0A0A0A">
                  ROUTER
                </text>

                <path d="M 74 50 L 128 24 L 166 24" fill="none" stroke="#A1A1AA" strokeWidth="1.2" strokeDasharray="3 3" />
                <path d="M 74 60 L 128 84 L 166 84" fill="none" stroke="#0A0A0A" strokeWidth="1.4" />

                <rect x="166" y="8" width="86" height="30" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.2" />
                <text x="209" y="27" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#52525B">
                  CLOUD NODE
                </text>

                <rect x="166" y="68" width="86" height="30" rx="6" fill="#0A0A0A" />
                <text x="209" y="87" textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF">
                  LOCAL EDGE
                </text>
              </svg>
            </div>
          </article>

          {/* Card 02: Zero-Drop Offline Queue */}
          <article className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-[#71717A] mb-2">02. Zero-Drop Offline Queue</div>
              <h3 className="text-base font-semibold text-[#0A0A0A]">
                Local Buffering &amp; Reconciliation
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Locally buffer agent operations during connectivity loss and reconcile pending
                events when a connection returns. Designed for resilient local buffering prior to
                cloud sync.
              </p>
            </div>

            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4">
              <svg
                viewBox="0 0 260 110"
                className="w-full h-auto"
                role="img"
                aria-label="Monochrome diagram showing pending events entering local queue and syncing upon reconnection"
              >
                <rect x="8" y="16" width="76" height="22" rx="4" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.2" />
                <text x="46" y="30" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#52525B">
                  EVT #01
                </text>

                <rect x="8" y="44" width="76" height="22" rx="4" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.2" />
                <text x="46" y="58" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#52525B">
                  EVT #02
                </text>

                <rect x="8" y="72" width="76" height="22" rx="4" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
                <text x="46" y="86" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#0A0A0A">
                  QUEUE [2]
                </text>

                <path d="M 90 55 L 148 55" fill="none" stroke="#0A0A0A" strokeWidth="1.3" />
                <polygon points="148,51 155,55 148,59" fill="#0A0A0A" />

                <rect x="160" y="36" width="92" height="38" rx="6" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1.2" />
                <text x="206" y="53" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#0A0A0A">
                  SYNC STATUS
                </text>
                <text x="206" y="66" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#71717A">
                  RECONCILE
                </text>
              </svg>
            </div>
          </article>

          {/* Card 03: Multimodal Edge Native */}
          <article className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-xs text-[#71717A] mb-2">03. Multimodal Edge Native</div>
              <h3 className="text-base font-semibold text-[#0A0A0A]">
                Voice &amp; Vision on ARM Silicon
              </h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                Designed for voice, vision and real-world AI workloads across resource-constrained
                ARM processors and mobile environments.
              </p>
            </div>

            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-4">
              <svg
                viewBox="0 0 260 110"
                className="w-full h-auto"
                role="img"
                aria-label="Monochrome diagram showing voice waveform and vision frame feeding into edge runtime node"
              >
                {/* Voice waveform box */}
                <rect x="8" y="12" width="92" height="36" rx="6" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.2" />
                <path
                  d="M 20 30 L 26 30 L 30 22 L 35 38 L 40 19 L 45 39 L 50 25 L 55 34 L 60 30 L 88 30"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Vision frame box */}
                <rect x="8" y="60" width="92" height="36" rx="6" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.2" />
                <rect x="22" y="69" width="22" height="18" rx="2" fill="none" stroke="#0A0A0A" strokeWidth="1.2" />
                <circle cx="33" cy="78" r="3.5" fill="none" stroke="#0A0A0A" strokeWidth="1.2" />
                <text x="52" y="81" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#52525B">
                  FRAME
                </text>

                <path d="M 100 30 L 136 55 M 100 78 L 136 55 L 154 55" fill="none" stroke="#0A0A0A" strokeWidth="1.2" />

                <rect x="154" y="34" width="98" height="42" rx="6" fill="#0A0A0A" />
                <text x="203" y="53" textAnchor="middle" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF">
                  ARM EDGE
                </text>
                <text x="203" y="65" textAnchor="middle" fontSize="8" fontFamily="JetBrains Mono, monospace" fill="#A1A1AA">
                  RUNTIME
                </text>
              </svg>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
