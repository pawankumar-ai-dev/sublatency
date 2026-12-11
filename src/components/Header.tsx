import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SublatencyLogo } from './SublatencyLogo';

interface HeaderProps {
  onOpenApiKeyModal: () => void;
  onOpenRepositoryModal: () => void;
}

export function Header({ onOpenApiKeyModal, onOpenRepositoryModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleAnchorClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-6">
        {/* Left: Brand Mark + Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('top');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
        >
          <SublatencyLogo size={26} />
          <span className="font-[family-name:var(--font-display)] text-[19px] font-semibold tracking-tight text-[#0A0A0A]">
            Sublatency
          </span>
        </a>

        {/* Right: Clean Sans-Serif Navigation + Solid Pill CTA */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 font-sans text-sm shrink-0"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('top');
            }}
            className="text-[#52525B] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
          >
            Home
          </a>
          <a
            href="#simulator"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('simulator');
            }}
            className="text-[#52525B] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
          >
            Simulator
          </a>
          <a
            href="#architecture"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('architecture');
            }}
            className="text-[#52525B] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
          >
            Architecture
          </a>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('pricing');
            }}
            className="text-[#52525B] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
          >
            Pricing
          </a>
          <button
            type="button"
            onClick={onOpenRepositoryModal}
            className="text-[#52525B] hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A0A0A] rounded-sm"
          >
            GitHub
          </button>

          <span className="h-3.5 w-px bg-[#E5E7EB]" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="bg-[#1C1C1E] text-white text-sm font-normal px-5 py-2 rounded-full hover:bg-black transition whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            Start building
          </button>
        </nav>

        {/* Mobile / Tablet Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E5E7EB] text-[#0A0A0A] hover:bg-[#F9FAFB] transition-colors cursor-pointer shrink-0"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[#E5E7EB] bg-white px-6 py-4 space-y-2 font-sans text-sm"
        >
          <div className="flex flex-col space-y-1">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('top');
              }}
              className="px-2 py-2 text-[#52525B] hover:text-[#0A0A0A] rounded-md hover:bg-[#F9FAFB] transition-colors"
            >
              Home
            </a>
            <a
              href="#simulator"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('simulator');
              }}
              className="px-2 py-2 text-[#52525B] hover:text-[#0A0A0A] rounded-md hover:bg-[#F9FAFB] transition-colors"
            >
              Simulator
            </a>
            <a
              href="#architecture"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('architecture');
              }}
              className="px-2 py-2 text-[#52525B] hover:text-[#0A0A0A] rounded-md hover:bg-[#F9FAFB] transition-colors"
            >
              Architecture
            </a>
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                handleAnchorClick('pricing');
              }}
              className="px-2 py-2 text-[#52525B] hover:text-[#0A0A0A] rounded-md hover:bg-[#F9FAFB] transition-colors"
            >
              Pricing
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRepositoryModal();
              }}
              className="px-2 py-2 text-left text-[#52525B] hover:text-[#0A0A0A] rounded-md hover:bg-[#F9FAFB] transition-colors cursor-pointer"
            >
              GitHub
            </button>
          </div>
          <div className="pt-2 border-t border-[#E5E7EB]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenApiKeyModal();
              }}
              className="w-full inline-flex items-center justify-center bg-[#1C1C1E] text-white text-sm font-normal px-5 py-2 rounded-full hover:bg-black transition cursor-pointer"
            >
              Start building
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
