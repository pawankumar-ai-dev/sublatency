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
      <div className="max-w-7xl mx-auto px-6 md:px-10 pb-16 sm:pb-20">
        {/* Top-Centered Editorial Headline */}
        <div className="max-w-2xl mx-auto text-center pt-10 pb-6">
          <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-[44px] font-normal tracking-tight leading-[1.15] text-[#0A0A0A] text-balance">
            offline-first{' '}
            <span className="font-serif italic font-normal">voice &amp; vision</span>{' '}
            infrastructure for AI agents
          </h1>
        </div>

        {/* Open-Canvas Engineering Schematic with 3 Dotted Callout Pointers */}
        <div className="max-w-5xl mx-auto my-4">
          {/* Top-Left & Top-Right Bracketed Annotations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-1">
            <p className="font-mono text-[11px] sm:text-xs text-[#52525B] leading-relaxed max-w-xs">
              [voice isolation — local acoustic processing even in noisy, zero-connectivity
              environments]
            </p>
            <p className="font-mono text-[11px] sm:text-xs text-[#52525B] leading-relaxed max-w-xs sm:ml-auto sm:text-right">
              [sub-150ms target inference — runs natively on constrained ARM &amp; mobile edge
              devices]
            </p>
          </div>

          {/* Monochrome Vector Blueprint */}
          <svg
            viewBox="0 0 960 338"
            className="w-full h-auto block"
            role="img"
            aria-label="Sublatency edge schematic connecting Voice Waveform, ARM Edge Silicon Chip, Optical Vision Viewfinder, and Local Sync Queue"
          >
            {/* Dotted Callout Pointer 1: Top-Left -> Voice Waveform Square */}
            <g>
              <polyline
                points="156,4 156,46 180,78"
                fill="none"
                stroke="#52525B"
                strokeWidth="1.25"
                strokeDasharray="2.5 4"
              />
              <circle cx="180" cy="78" r="2.75" fill="#0A0A0A" />
            </g>

            {/* Dotted Callout Pointer 2: Top-Right -> ARM Edge Silicon Chip */}
            <g>
              <polyline
                points="804,4 804,34 552,68"
                fill="none"
                stroke="#52525B"
                strokeWidth="1.25"
                strokeDasharray="2.5 4"
              />
              <circle cx="552" cy="68" r="2.75" fill="#0A0A0A" />
            </g>

            {/* Dotted Callout Pointer 3: Local Sync Queue -> Bottom-Center */}
            <g>
              <line
                x1="480"
                y1="292"
                x2="480"
                y2="334"
                stroke="#52525B"
                strokeWidth="1.25"
                strokeDasharray="2.5 4"
              />
              <circle cx="480" cy="292" r="2.75" fill="#0A0A0A" />
            </g>

            {/* Left Node: Acoustic Voice Waveform inside Crisp Thin-Bordered Square */}
            <g>
              <rect
                x="118"
                y="80"
                width="124"
                height="124"
                rx="4"
                fill="#FFFFFF"
                stroke="#0A0A0A"
                strokeWidth="1.25"
              />
              <rect
                x="126"
                y="88"
                width="108"
                height="108"
                rx="2"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              {/* Acoustic Waveform Bars */}
              <rect x="140" y="136" width="3" height="12" rx="1.5" fill="#D4D4D8" />
              <rect x="148" y="128" width="3" height="28" rx="1.5" fill="#0A0A0A" />
              <rect x="156" y="118" width="3" height="48" rx="1.5" fill="#0A0A0A" />
              <rect x="164" y="131" width="3" height="22" rx="1.5" fill="#0A0A0A" />
              <rect x="172" y="110" width="3" height="64" rx="1.5" fill="#0A0A0A" />
              <rect x="180" y="104" width="3" height="76" rx="1.5" fill="#0A0A0A" />
              <rect x="188" y="116" width="3" height="52" rx="1.5" fill="#0A0A0A" />
              <rect x="196" y="124" width="3" height="36" rx="1.5" fill="#0A0A0A" />
              <rect x="204" y="130" width="3" height="24" rx="1.5" fill="#0A0A0A" />
              <rect x="212" y="136" width="3" height="12" rx="1.5" fill="#D4D4D8" />
              <text
                x="180"
                y="222"
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill="#52525B"
                letterSpacing="0.06em"
              >
                VOICE WAVEFORM
              </text>
            </g>

            {/* Connector: Voice Waveform -> ARM Edge Silicon Chip */}
            <g>
              <line x1="242" y1="142" x2="386" y2="142" stroke="#0A0A0A" strokeWidth="1.25" />
              <circle cx="242" cy="142" r="2.5" fill="#0A0A0A" />
              <polygon points="382,138 390,142 382,146" fill="#0A0A0A" />
            </g>

            {/* Center Node: ARM Edge Silicon Chip with Concentric Signal Rings & Pin Connectors */}
            <g>
              {/* Concentric Signal Rings */}
              <circle
                cx="480"
                cy="142"
                r="82"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle cx="480" cy="142" r="68" fill="none" stroke="#D4D4D8" strokeWidth="1" />

              {/* Top & Bottom Pin Connectors */}
              <line x1="452" y1="78" x2="452" y2="90" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="466" y1="78" x2="466" y2="90" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="480" y1="78" x2="480" y2="90" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="494" y1="78" x2="494" y2="90" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="508" y1="78" x2="508" y2="90" stroke="#0A0A0A" strokeWidth="1.25" />

              <line x1="452" y1="194" x2="452" y2="206" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="466" y1="194" x2="466" y2="206" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="480" y1="194" x2="480" y2="206" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="494" y1="194" x2="494" y2="206" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="508" y1="194" x2="508" y2="206" stroke="#0A0A0A" strokeWidth="1.25" />

              {/* Left & Right Pin Connectors */}
              <line x1="416" y1="114" x2="428" y2="114" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="416" y1="128" x2="428" y2="128" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="416" y1="156" x2="428" y2="156" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="416" y1="170" x2="428" y2="170" stroke="#0A0A0A" strokeWidth="1.25" />

              <line x1="532" y1="114" x2="544" y2="114" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="532" y1="128" x2="544" y2="128" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="532" y1="156" x2="544" y2="156" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="532" y1="170" x2="544" y2="170" stroke="#0A0A0A" strokeWidth="1.25" />

              {/* Chip Outer Package */}
              <rect
                x="428"
                y="90"
                width="104"
                height="104"
                rx="6"
                fill="#FFFFFF"
                stroke="#0A0A0A"
                strokeWidth="1.5"
              />
              {/* Inner Package Trace Frame */}
              <rect
                x="438"
                y="100"
                width="84"
                height="84"
                rx="4"
                fill="#FFFFFF"
                stroke="#E5E7EB"
                strokeWidth="1"
              />
              {/* Silicon Core */}
              <rect x="454" y="116" width="52" height="52" rx="3" fill="#0A0A0A" />
              <rect
                x="464"
                y="126"
                width="32"
                height="32"
                rx="2"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1"
              />
              <circle cx="480" cy="142" r="4" fill="#FFFFFF" />
            </g>

            {/* Connector: ARM Edge Silicon Chip -> Optical Vision Viewfinder */}
            <g>
              <line x1="544" y1="142" x2="710" y2="142" stroke="#0A0A0A" strokeWidth="1.25" />
              <circle cx="544" cy="142" r="2.5" fill="#0A0A0A" />
              <polygon points="706,138 714,142 706,146" fill="#0A0A0A" />
            </g>

            {/* Right Node: Optical Vision Viewfinder Frame */}
            <g>
              <rect
                x="718"
                y="80"
                width="124"
                height="124"
                rx="4"
                fill="#FFFFFF"
                stroke="#0A0A0A"
                strokeWidth="1.25"
              />
              {/* Rule-of-Thirds Grid */}
              <line x1="759" y1="88" x2="759" y2="196" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="801" y1="88" x2="801" y2="196" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="726" y1="121" x2="834" y2="121" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="726" y1="163" x2="834" y2="163" stroke="#E5E7EB" strokeWidth="1" />

              {/* Viewfinder Corner Brackets */}
              <path
                d="M 734 106 L 734 94 L 746 94"
                fill="none"
                stroke="#0A0A0A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 814 94 L 826 94 L 826 106"
                fill="none"
                stroke="#0A0A0A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 734 178 L 734 190 L 746 190"
                fill="none"
                stroke="#0A0A0A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 814 190 L 826 190 L 826 178"
                fill="none"
                stroke="#0A0A0A"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Central Optical Reticle */}
              <circle cx="780" cy="142" r="18" fill="none" stroke="#0A0A0A" strokeWidth="1.15" />
              <circle cx="780" cy="142" r="4" fill="none" stroke="#0A0A0A" strokeWidth="1.25" />
              <line x1="780" y1="118" x2="780" y2="132" stroke="#0A0A0A" strokeWidth="1.1" />
              <line x1="780" y1="152" x2="780" y2="166" stroke="#0A0A0A" strokeWidth="1.1" />
              <line x1="756" y1="142" x2="770" y2="142" stroke="#0A0A0A" strokeWidth="1.1" />
              <line x1="790" y1="142" x2="804" y2="142" stroke="#0A0A0A" strokeWidth="1.1" />

              <text
                x="780"
                y="222"
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill="#52525B"
                letterSpacing="0.06em"
              >
                VISION FRAME
              </text>
            </g>

            {/* Vertical Bus Connector: ARM Edge Chip -> Local Sync Queue */}
            <g>
              <line x1="480" y1="206" x2="480" y2="238" stroke="#0A0A0A" strokeWidth="1.25" />
              <polygon points="476,234 480,242 484,234" fill="#0A0A0A" />
            </g>

            {/* Bottom Node: Local Sync Queue Buffer Block */}
            <g>
              <rect
                x="380"
                y="244"
                width="200"
                height="48"
                rx="4"
                fill="#FFFFFF"
                stroke="#0A0A0A"
                strokeWidth="1.25"
              />
              {/* Buffer Queue Segments */}
              <rect x="392" y="254" width="16" height="12" rx="1.5" fill="#0A0A0A" />
              <rect x="412" y="254" width="16" height="12" rx="1.5" fill="#0A0A0A" />
              <rect x="432" y="254" width="16" height="12" rx="1.5" fill="#0A0A0A" />
              <rect
                x="452"
                y="254"
                width="16"
                height="12"
                rx="1.5"
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="1"
              />
              <rect
                x="472"
                y="254"
                width="16"
                height="12"
                rx="1.5"
                fill="none"
                stroke="#D4D4D8"
                strokeWidth="1"
              />
              <text
                x="534"
                y="263"
                textAnchor="middle"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fill="#52525B"
              >
                RING BUFFER
              </text>
              <text
                x="480"
                y="282"
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill="#0A0A0A"
                letterSpacing="0.06em"
              >
                LOCAL SYNC QUEUE
              </text>
            </g>
          </svg>

          {/* Bottom-Center Bracketed Annotation */}
          <p className="mt-1 max-w-lg mx-auto text-center font-mono text-[11px] sm:text-xs text-[#52525B] leading-relaxed">
            [zero-drop sync queue — buffers multimodal context locally and reconciles on reconnect]
          </p>
        </div>

        {/* Bottom-Centered Runtime Title & Dual CTAs */}
        <div className="text-center mt-6">
          <div className="font-[family-name:var(--font-display)] text-[28px] font-medium tracking-tight text-[#0A0A0A]">
            <span aria-hidden="true" className="mr-2">
              •
            </span>
            sublatency runtime v0.1
          </div>
          <p className="font-mono text-xs sm:text-sm text-[#52525B] max-w-xl mx-auto mt-2">
            voice &amp; vision infrastructure for real-world agent execution
          </p>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={scrollToSimulator}
              className="px-7 py-2.5 text-sm font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-full hover:border-[#0A0A0A] hover:bg-[#FAFAFA] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              learn more
            </button>

            <button
              type="button"
              onClick={onOpenApiKeyModal}
              className="bg-[#0A0A0A] text-white px-7 py-2.5 text-sm font-medium rounded-full hover:bg-[#27272A] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
            >
              start building for free
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
