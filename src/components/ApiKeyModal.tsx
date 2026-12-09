import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { SublatencyLogo } from './SublatencyLogo';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRequestEarlyAccess: () => void;
}

const DEMO_API_KEY = 'sub_live_demo_preview_01a9f8c2e4b7d603';

export function ApiKeyModal({ isOpen, onClose, onRequestEarlyAccess }: ApiKeyModalProps) {
  const [copiedKey, setCopiedKey] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_API_KEY);
      setCopiedKey(true);
      window.setTimeout(() => setCopiedKey(false), 2000);
    } catch {
      setCopiedKey(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-key-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <SublatencyLogo size={22} />
              <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight text-[#0A0A0A]">
                Sublatency
              </span>
            </div>
            <div>
              <h2 id="api-key-modal-title" className="text-lg font-semibold text-[#0A0A0A]">
                Get Started with Sublatency
              </h2>
              <p className="text-xs text-[#71717A] mt-0.5">
                Explore the developer experience and prepare your integration.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] text-[#52525B] hover:text-[#0A0A0A] hover:bg-[#F9FAFB] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium text-[#0A0A0A]">
              DEMO API KEY (NOT FOR PRODUCTION)
            </span>
            <span className="font-mono text-[11px] text-[#71717A]">Frontend preview only</span>
          </div>

          <div className="flex items-center justify-between gap-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-3.5 py-3">
            <code className="text-xs sm:text-sm font-mono text-[#0A0A0A] overflow-x-auto whitespace-nowrap">
              {DEMO_API_KEY}
            </code>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-md hover:bg-[#F3F4F6] transition-colors shrink-0 cursor-pointer"
            >
              {copiedKey ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#0A0A0A]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#52525B]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 space-y-2 text-xs text-[#52525B] leading-relaxed">
          <p className="font-medium text-[#0A0A0A]">
            Security &amp; Credential Notice
          </p>
          <p>
            This sample <code className="text-[#0A0A0A]">sub_live_...</code> token is strictly a
            demonstration string for previewing the SDK workflow and is not a valid production
            credential.
          </p>
          <p>
            Production key issuance requires server-side cryptographic generation, hashed key
            storage, request authentication, rate limiting, and key revocation.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#F0F0F0]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestEarlyAccess();
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-2 text-xs font-medium text-white bg-[#0A0A0A] rounded-full hover:bg-[#27272A] transition-colors cursor-pointer"
          >
            Request early access credentials →
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-[#52525B] bg-white border border-[#E5E7EB] rounded-full hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
