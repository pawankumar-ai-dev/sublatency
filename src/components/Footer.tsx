import { SublatencyLogo } from './SublatencyLogo';

interface FooterProps {
  onOpenRepositoryModal: () => void;
  onOpenLlmsSpecModal: () => void;
}

export function Footer({ onOpenRepositoryModal, onOpenLlmsSpecModal }: FooterProps) {
  const scrollToDocs = () => {
    const el = document.getElementById('architecture');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-white border-t border-[#E5E7EB]">
      {/* Final Brand Message */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center border-b border-[#F0F0F0]">
        <p className="text-lg sm:text-xl font-medium tracking-tight text-[#0A0A0A] text-balance">
          AI agents should not stop working when the network disappears.
        </p>
        <p className="mt-2 text-sm text-[#71717A] italic">
          Offline-first intelligence. Built for the real world.
        </p>
      </div>

      {/* Minimal Footer Bar */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <a
            href="#top"
            aria-label="Sublatency home"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
          >
            <SublatencyLogo size={28} />
            <span className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-tight text-[#0A0A0A]">
              Sublatency
            </span>
          </a>
          <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
          <span className="text-xs text-[#71717A]">© 2026 Sublatency</span>
          <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
          <span className="font-mono text-[11px] text-[#71717A]">v0.1.0 Public Beta</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#52525B]">
          <button
            type="button"
            onClick={onOpenRepositoryModal}
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            GitHub
          </button>
          <a
            href="#architecture"
            onClick={(e) => {
              e.preventDefault();
              scrollToDocs();
            }}
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 whitespace-nowrap"
          >
            Docs
          </a>
          <button
            type="button"
            onClick={onOpenLlmsSpecModal}
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap font-mono"
          >
            llms.txt
          </button>
          <a
            href="https://agrenovaai.in"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0A0A0A] hover:underline underline-offset-4 whitespace-nowrap"
          >
            AgreNova AI
          </a>
        </nav>
      </div>
    </footer>
  );
}
