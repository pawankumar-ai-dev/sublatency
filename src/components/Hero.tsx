interface HeroProps {
  onOpenApiKeyModal: () => void;
  onOpenFounderModal?: () => void;
}

export function Hero({ onOpenApiKeyModal }: HeroProps) {
  const scrollToSimulator = () => {
    const el = document.getElementById('simulator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-16 sm:pt-20 sm:pb-20">
        {/* Beta Badge */}
        <div className="text-center mb-6">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#FAFAFA] border border-[#E5E7EB] font-mono text-[11px] text-[#0A0A0A] tracking-tight">
            ● v0.1.0 PUBLIC BETA · OFFLINE EDGE RUNTIME
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-medium tracking-[-0.03em] text-[#0A0A0A] max-w-3xl mx-auto text-center leading-[1.12] text-balance">
          Offline-first voice &amp; vision infrastructure for AI agents
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-2xl mx-auto text-center text-base sm:text-lg leading-relaxed text-[#52525B]">
          Give your AI agents sub-150ms target multimodal intelligence on ARM and mobile
          devices—even when the network drops to zero. Automatic cloud sync when connectivity
          returns.
        </p>

        {/* Primary CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-sm sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-2.5 text-sm font-medium text-white bg-[#0A0A0A] rounded-full hover:bg-[#27272A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            Start building for free →
          </button>

          <button
            type="button"
            onClick={scrollToSimulator}
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-2.5 text-sm font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-full hover:border-[#0A0A0A] hover:bg-[#FAFAFA] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            Explore simulator
          </button>
        </div>

        {/* Framed Edge Schematic Card */}
        <div className="mt-12 sm:mt-14 max-w-4xl mx-auto bg-[#FAFAFA] border border-[#E5E7EB] rounded-xl p-6 md:p-8">
          {/* Top Status Bar */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E7EB] border-b border-[#E5E7EB] pb-5">
            <div className="py-2 md:py-0 md:pr-4 text-left md:text-center font-mono text-[11px] text-[#0A0A0A] tracking-tight">
              01 / VOICE: ON-DEVICE ISOLATION
            </div>
            <div className="py-2 md:py-0 md:px-4 text-left md:text-center font-mono text-[11px] text-[#0A0A0A] tracking-tight">
              02 / LATENCY: &lt;150MS TARGET
            </div>
            <div className="py-2 md:py-0 md:pl-4 text-left md:text-center font-mono text-[11px] text-[#0A0A0A] tracking-tight">
              03 / SYNC: ZERO-DROP QUEUE
            </div>
          </div>

          {/* Central Schematic: Voice Waveform -> ARM Edge Core -> Vision Frame */}
          <div className="mt-6 bg-white border border-[#E5E7EB] rounded-lg px-4 py-6 sm:px-8 sm:py-8">
            <svg
              viewBox="0 0 760 200"
              className="w-full h-auto block"
              role="img"
              aria-label="Sublatency schematic pipeline connecting Voice Waveform to ARM Edge Core to Vision Frame"
            >
              {/* Subtle Architectural Baseline */}
              <line x1="24" y1="92" x2="736" y2="92" stroke="#E5E7EB" strokeWidth="1" />

              {/* 1. Voice Waveform Module (Left) */}
              <g>
                <rect
                  x="32"
                  y="40"
                  width="148"
                  height="104"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#0A0A0A"
                  strokeWidth="1.25"
                />
                <rect
                  x="40"
                  y="48"
                  width="132"
                  height="88"
                  rx="3"
                  fill="none"
                  stroke="#E5E7EB"
                  strokeWidth="1"
                />
                {/* Acoustic Waveform Bars */}
                <rect x="53" y="86" width="3.5" height="12" rx="1.75" fill="#E5E7EB" />
                <rect x="62" y="78" width="3.5" height="28" rx="1.75" fill="#0A0A0A" />
                <rect x="71" y="69" width="3.5" height="46" rx="1.75" fill="#0A0A0A" />
                <rect x="80" y="81" width="3.5" height="22" rx="1.75" fill="#0A0A0A" />
                <rect x="89" y="61" width="3.5" height="62" rx="1.75" fill="#0A0A0A" />
                <rect x="98" y="56" width="3.5" height="72" rx="1.75" fill="#0A0A0A" />
                <rect x="107" y="66" width="3.5" height="52" rx="1.75" fill="#0A0A0A" />
                <rect x="116" y="63" width="3.5" height="58" rx="1.75" fill="#0A0A0A" />
                <rect x="125" y="75" width="3.5" height="34" rx="1.75" fill="#0A0A0A" />
                <rect x="134" y="80" width="3.5" height="24" rx="1.75" fill="#0A0A0A" />
                <rect x="143" y="85" width="3.5" height="14" rx="1.75" fill="#0A0A0A" />
                <rect x="152" y="87" width="3.5" height="10" rx="1.75" fill="#E5E7EB" />

                <text
                  x="106"
                  y="174"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#0A0A0A"
                >
                  Voice Waveform
                </text>
              </g>

              {/* Solid Directional Connector 1 */}
              <g>
                <line x1="180" y1="92" x2="286" y2="92" stroke="#0A0A0A" strokeWidth="1.5" />
                <circle cx="180" cy="92" r="2.5" fill="#0A0A0A" />
                <polygon points="282,87 292,92 282,97" fill="#0A0A0A" />
              </g>

              {/* 2. ARM Edge Core Module (Center) */}
              <g>
                {/* Circuit Edge Pins (Top & Bottom) */}
                <line x1="352" y1="22" x2="352" y2="34" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="366" y1="22" x2="366" y2="34" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="380" y1="22" x2="380" y2="34" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="394" y1="22" x2="394" y2="34" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="408" y1="22" x2="408" y2="34" stroke="#0A0A0A" strokeWidth="1.3" />

                <line x1="352" y1="150" x2="352" y2="162" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="366" y1="150" x2="366" y2="162" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="380" y1="150" x2="380" y2="162" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="394" y1="150" x2="394" y2="162" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="408" y1="150" x2="408" y2="162" stroke="#0A0A0A" strokeWidth="1.3" />

                {/* Circuit Edge Pins (Left & Right) */}
                <line x1="310" y1="64" x2="322" y2="64" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="310" y1="78" x2="322" y2="78" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="310" y1="106" x2="322" y2="106" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="310" y1="120" x2="322" y2="120" stroke="#0A0A0A" strokeWidth="1.3" />

                <line x1="438" y1="64" x2="450" y2="64" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="438" y1="78" x2="450" y2="78" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="438" y1="106" x2="450" y2="106" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="438" y1="120" x2="450" y2="120" stroke="#0A0A0A" strokeWidth="1.3" />

                {/* Outer Processor Housing */}
                <rect
                  x="322"
                  y="34"
                  width="116"
                  height="116"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#0A0A0A"
                  strokeWidth="1.6"
                />
                {/* Inner Structural Frame */}
                <rect
                  x="333"
                  y="45"
                  width="94"
                  height="94"
                  rx="5"
                  fill="#FFFFFF"
                  stroke="#E5E7EB"
                  strokeWidth="1.1"
                />
                <line x1="333" y1="92" x2="354" y2="92" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="406" y1="92" x2="427" y2="92" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="380" y1="45" x2="380" y2="66" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="380" y1="118" x2="380" y2="139" stroke="#E5E7EB" strokeWidth="1" />

                {/* Silicon Core */}
                <rect x="354" y="66" width="52" height="52" rx="4" fill="#0A0A0A" />
                <rect
                  x="365"
                  y="77"
                  width="30"
                  height="30"
                  rx="2"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
                <circle cx="380" cy="92" r="4.5" fill="#FFFFFF" />

                <text
                  x="380"
                  y="184"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#0A0A0A"
                >
                  ARM Edge Core
                </text>
              </g>

              {/* Solid Directional Connector 2 */}
              <g>
                <line x1="438" y1="92" x2="570" y2="92" stroke="#0A0A0A" strokeWidth="1.5" />
                <circle cx="438" cy="92" r="2.5" fill="#0A0A0A" />
                <polygon points="566,87 576,92 566,97" fill="#0A0A0A" />
              </g>

              {/* 3. Vision Frame Module (Right) */}
              <g>
                <rect
                  x="580"
                  y="40"
                  width="148"
                  height="104"
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#0A0A0A"
                  strokeWidth="1.25"
                />
                {/* Optical Grid Lines */}
                <line x1="629" y1="48" x2="629" y2="136" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="679" y1="48" x2="679" y2="136" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="588" y1="75" x2="720" y2="75" stroke="#E5E7EB" strokeWidth="1" />
                <line x1="588" y1="109" x2="720" y2="109" stroke="#E5E7EB" strokeWidth="1" />

                {/* Viewfinder Corner Brackets */}
                <path
                  d="M 596 66 L 596 52 L 610 52"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 698 52 L 712 52 L 712 66"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 596 118 L 596 132 L 610 132"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 698 132 L 712 132 L 712 118"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Detection Bounding Composition & Reticle */}
                <rect
                  x="622"
                  y="66"
                  width="64"
                  height="52"
                  rx="2"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="1.2"
                />
                <circle cx="654" cy="92" r="14" fill="none" stroke="#E5E7EB" strokeWidth="1.1" />
                <circle cx="654" cy="92" r="4" fill="none" stroke="#0A0A0A" strokeWidth="1.3" />
                <line x1="654" y1="72" x2="654" y2="82" stroke="#0A0A0A" strokeWidth="1.1" />
                <line x1="654" y1="102" x2="654" y2="112" stroke="#0A0A0A" strokeWidth="1.1" />
                <line x1="634" y1="92" x2="644" y2="92" stroke="#0A0A0A" strokeWidth="1.1" />
                <line x1="664" y1="92" x2="674" y2="92" stroke="#0A0A0A" strokeWidth="1.1" />

                <text
                  x="654"
                  y="174"
                  textAnchor="middle"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#0A0A0A"
                >
                  Vision Frame
                </text>
              </g>
            </svg>
          </div>
        </div>

        {/* Preserved Product Identity Block */}
        <div className="mt-10 sm:mt-12 text-center">
          <div className="font-[family-name:var(--font-display)] text-[28px] font-medium tracking-tight text-[#0A0A0A]">
            <span aria-hidden="true" className="mr-2">
              •
            </span>
            sublatency runtime v0.1
          </div>
          <p className="mt-2 max-w-xl mx-auto font-mono text-xs sm:text-[13px] text-[#52525B] tracking-tight">
            voice &amp; vision infrastructure for real-world agent execution
          </p>
        </div>
      </div>
    </section>
  );
}
