import { Check } from 'lucide-react';
import { PRICING_TIERS, type PricingTier } from '../data/sublatency';

interface PricingSectionProps {
  onSelectTier: (tier: PricingTier) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F0F0F0] bg-[#FAFAFA]/50"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="font-mono text-xs text-[#71717A] tracking-tight mb-2">
            PROPOSED TIERS · EARLY ACCESS
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0A0A0A]">
            Simple Pricing. Built to Scale.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed">
            Planned developer and fleet tiers. Select a tier below to request early access or
            discuss custom hardware deployment requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 border ${
                tier.highlighted ? 'border-[#0A0A0A]' : 'border-[#E5E7EB]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[#0A0A0A]">{tier.name}</h3>
                  {tier.highlighted && (
                    <span className="font-mono text-[11px] text-[#0A0A0A]">Planned Flagship</span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[#71717A]">{tier.audience}</p>

                <div className="mt-5 pb-5 border-b border-[#F0F0F0] flex items-baseline gap-1.5">
                  <span className="text-3xl font-semibold tracking-tight text-[#0A0A0A] tabular-nums">
                    {tier.price}
                  </span>
                  {tier.cadence && (
                    <span className="text-sm text-[#71717A]">{tier.cadence}</span>
                  )}
                </div>

                <ul className="mt-5 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-[#52525B]">
                      <Check className="w-4 h-4 text-[#0A0A0A] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectTier(tier)}
                className={`w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
                  tier.highlighted
                    ? 'bg-[#0A0A0A] text-white hover:bg-[#27272A]'
                    : 'bg-white text-[#0A0A0A] border border-[#E5E7EB] hover:bg-[#F9FAFB] hover:border-[#D4D4D8]'
                }`}
              >
                {tier.ctaLabel}
              </button>
            </article>
          ))}
        </div>

        <p className="text-xs text-[#71717A] text-center max-w-2xl mx-auto">
          Billing, automated quota enforcement, voice packs, and SLAs are planned roadmap
          offerings and are not yet active in this public beta preview. Actions open the early
          access inquiry flow.
        </p>
      </div>
    </section>
  );
}
