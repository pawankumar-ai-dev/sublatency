export function ArchitectureDiagram() {
  return (
    <section
      id="architecture"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F0F0F0] bg-[#FAFAFA]/50"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#71717A] tracking-tight mb-2">
              PROPOSED SYSTEM ARCHITECTURE · REFERENCE BLUEPRINT
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
              One Runtime. Multiple Execution Environments.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
              The target Sublatency SDK architecture separates agent orchestration from network
              volatility—routing between cloud multimodal models and local edge runtimes while
              keeping local state synchronized.
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#71717A] whitespace-nowrap">
            Target pipeline blueprint
          </span>
        </div>

        {/* Clean Monochrome Pipeline */}
        <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-10">
          <div className="max-w-2xl mx-auto flex flex-col items-center">
            {/* Layer 1: AI Agent */}
            <div className="w-full max-w-xs bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl px-5 py-3.5 text-center">
              <div className="text-sm font-semibold text-[#0A0A0A]">AI Agent</div>
              <div className="font-mono text-[11px] text-[#71717A] mt-0.5">
                Voice, vision &amp; tool invocations
              </div>
            </div>

            <div className="w-px h-7 bg-[#D4D4D8]" aria-hidden="true" />

            {/* Layer 2: Sublatency SDK */}
            <div className="w-full max-w-xs bg-white border border-[#0A0A0A] rounded-xl px-5 py-3.5 text-center">
              <div className="text-sm font-semibold text-[#0A0A0A]">Sublatency SDK</div>
              <div className="font-mono text-[11px] text-[#52525B] mt-0.5">
                Unified TypeScript &amp; native interface
              </div>
            </div>

            <div className="w-px h-7 bg-[#0A0A0A]" aria-hidden="true" />

            {/* Layer 3: Network-Aware Router */}
            <div className="w-full max-w-sm bg-[#0A0A0A] text-white rounded-xl px-5 py-4 text-center">
              <div className="text-sm font-semibold">Network-Aware Router</div>
              <div className="font-mono text-[11px] text-[#D4D4D8] mt-1">
                Connectivity · Latency target · Payload policy
              </div>
            </div>

            {/* Split Connectors */}
            <div className="w-full max-w-xl grid grid-cols-2 h-8 relative" aria-hidden="true">
              <div className="border-r border-[#D4D4D8] h-4" />
              <div className="h-4" />
              <div className="col-span-2 grid grid-cols-2">
                <div className="border-t border-l border-[#D4D4D8] mx-auto w-1/2 h-4 translate-x-1/2" />
                <div className="border-t border-r border-[#0A0A0A] mx-auto w-1/2 h-4 -translate-x-1/2" />
              </div>
            </div>

            {/* Layer 4: Dual Execution Environments */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
                  <span className="text-sm font-semibold text-[#0A0A0A]">Cloud Inference</span>
                  <span className="font-mono text-[11px] text-[#71717A]">ONLINE PATH</span>
                </div>
                <ul className="mt-3 space-y-2 font-mono text-xs text-[#52525B]">
                  <li className="flex items-center justify-between bg-white border border-[#E5E7EB] rounded-md px-3 py-1.5">
                    <span className="text-[#0A0A0A]">Gemini</span>
                    <span className="text-[11px] text-[#71717A]">Cloud target</span>
                  </li>
                  <li className="flex items-center justify-between bg-white border border-[#E5E7EB] rounded-md px-3 py-1.5">
                    <span className="text-[#0A0A0A]">OpenAI</span>
                    <span className="text-[11px] text-[#71717A]">Cloud target</span>
                  </li>
                </ul>
              </div>

              <div className="bg-[#F9FAFB] border border-[#0A0A0A] rounded-xl p-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
                  <span className="text-sm font-semibold text-[#0A0A0A]">Local Edge Runtime</span>
                  <span className="font-mono text-[11px] text-[#0A0A0A]">OFFLINE PATH</span>
                </div>
                <ul className="mt-3 space-y-2 font-mono text-xs text-[#52525B]">
                  <li className="flex items-center justify-between bg-white border border-[#E5E7EB] rounded-md px-3 py-1.5">
                    <span className="text-[#0A0A0A]">ARM</span>
                    <span className="text-[11px] text-[#71717A]">Edge compute</span>
                  </li>
                  <li className="flex items-center justify-between bg-white border border-[#E5E7EB] rounded-md px-3 py-1.5">
                    <span className="text-[#0A0A0A]">WebGPU</span>
                    <span className="text-[11px] text-[#71717A]">Browser / device</span>
                  </li>
                  <li className="flex items-center justify-between bg-white border border-[#E5E7EB] rounded-md px-3 py-1.5">
                    <span className="text-[#0A0A0A]">Local model runtimes</span>
                    <span className="text-[11px] text-[#71717A]">On-device</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Merge Connector */}
            <div className="w-px h-7 bg-[#0A0A0A] mt-3" aria-hidden="true" />

            {/* Layer 5: Local State & Sync Queue */}
            <div className="w-full max-w-md bg-white border border-[#E5E7EB] rounded-xl px-5 py-4 text-center">
              <div className="text-sm font-semibold text-[#0A0A0A]">Local State &amp; Sync Queue</div>
              <div className="font-mono text-[11px] text-[#71717A] mt-1">
                Persists offline operations locally · Reconciles when connectivity returns
              </div>
            </div>
          </div>

          <p className="mt-8 pt-5 border-t border-[#F0F0F0] text-xs text-[#71717A] text-center">
            Architectural distinction: Above diagram outlines the proposed Sublatency runtime
            architecture. Interactive execution on this site uses the client-side Live Edge
            Simulator.
          </p>
        </div>
      </div>
    </section>
  );
}
