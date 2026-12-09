import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { USE_CASE_CATEGORIES } from '../data/sublatency';

export function UseCaseShowcase() {
  return (
    <section id="use-cases" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F0F0F0]">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#71717A] tracking-tight mb-2">
            EDGE AI USE CASES
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
            Designed for the Real World
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Built for environments where field hardware, mobile devices, and autonomous systems
            cannot depend on continuous broadband connectivity.
          </p>
        </div>

        {/* 4 Use-Case Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {USE_CASE_CATEGORIES.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#0A0A0A]">{item.title}</h3>
                <p className="mt-2 text-xs text-[#52525B] leading-relaxed">{item.summary}</p>
              </div>
              <div className="pt-3 border-t border-[#F0F0F0] font-mono text-[11px] text-[#71717A]">
                {item.modalities}
              </div>
            </div>
          ))}
        </div>

        {/* Featured Reference Project: AgreNova AI */}
        <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A]">
                <span className="font-medium text-[#0A0A0A]">Featured Reference Initiative</span>
                <span aria-hidden="true">·</span>
                <span>Independent Project</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0A0A0A]">
                AgreNova AI
              </h3>

              <p className="text-sm text-[#52525B] leading-relaxed max-w-xl">
                An independent multimodal agricultural AI initiative exploring voice-based
                assistance and image-enabled crop diagnostics for Indian agriculture.
              </p>

              <p className="text-xs text-[#71717A]">
                Note: AgreNova AI is referenced strictly as an independent real-world domain
                example and is not presented as a Sublatency customer or deployed integration.
              </p>

              <div className="pt-2">
                <a
                  href="https://agrenovaai.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-full hover:bg-[#F3F4F6] hover:border-[#D4D4D8] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                >
                  <span>Explore AgreNova AI</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Concise Monochrome Use-Case Visualization */}
            <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-5">
              <div className="text-[11px] font-mono text-[#71717A] mb-4">
                MULTIMODAL WORKFLOW ILLUSTRATION
              </div>

              <div className="flex flex-col space-y-2.5">
                <div className="flex items-center justify-between border border-[#E5E7EB] bg-[#F9FAFB] rounded-lg px-3.5 py-2.5">
                  <span className="text-xs font-medium text-[#0A0A0A]">Voice Input</span>
                  <span className="font-mono text-[11px] text-[#71717A]">Regional speech</span>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5 text-[#71717A] rotate-90" />
                </div>

                <div className="flex items-center justify-between border border-[#0A0A0A] bg-[#0A0A0A] text-white rounded-lg px-3.5 py-2.5">
                  <span className="text-xs font-medium">AI Processing</span>
                  <span className="font-mono text-[11px] text-[#D4D4D8]">Multimodal context</span>
                </div>

                <div className="flex justify-center" aria-hidden="true">
                  <ArrowRight className="w-3.5 h-3.5 text-[#71717A] rotate-90" />
                </div>

                <div className="flex items-center justify-between border border-[#E5E7EB] bg-[#F9FAFB] rounded-lg px-3.5 py-2.5">
                  <span className="text-xs font-medium text-[#0A0A0A]">Crop Image Analysis</span>
                  <span className="font-mono text-[11px] text-[#71717A]">Surface diagnostics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
