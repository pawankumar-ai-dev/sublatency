import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { LLMS_TXT_SPEC, type PricingTier } from '../data/sublatency';
import { SublatencyLogo } from './SublatencyLogo';

export type EarlyAccessContext =
  | { type: 'founder' }
  | { type: 'repository' }
  | { type: 'llms-spec' }
  | { type: 'tier'; tier: PricingTier };

interface EarlyAccessModalProps {
  context: EarlyAccessContext | null;
  onClose: () => void;
}

export function EarlyAccessModal({ context, onClose }: EarlyAccessModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [hardware, setHardware] = useState('ARM Edge / Linux');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedSpec, setCopiedSpec] = useState(false);

  useEffect(() => {
    setError(null);
    setSubmitted(false);
    setCopiedSpec(false);
  }, [context]);

  useEffect(() => {
    if (!context) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [context, onClose]);

  if (!context) return null;

  const getHeaderCopy = () => {
    if (context.type === 'llms-spec') {
      return {
        title: 'Agent Integration Spec (llms.txt Preview)',
        subtitle: 'Draft specification preview. Live endpoint hosting is in pre-release beta.',
      };
    }
    if (context.type === 'repository') {
      return {
        title: 'Source Repository & Early Access',
        subtitle:
          'Sublatency is currently in v0.1.0 Public Beta. Request early repository and SDK preview access.',
      };
    }
    if (context.type === 'tier') {
      return {
        title: `${context.tier.name} Tier — Early Access Request`,
        subtitle: `${context.tier.price}${context.tier.cadence ? ` ${context.tier.cadence}` : ''} · Proposed roadmap tier`,
      };
    }
    return {
      title: 'Talk to Founder',
      subtitle: 'Prepare an engineering or deployment inquiry for the Sublatency team.',
    };
  };

  const { title, subtitle } = getHeaderCopy();

  const handleCopyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedSpec(true);
      window.setTimeout(() => setCopiedSpec(false), 2000);
    } catch {
      setCopiedSpec(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const inquirySummary = `Sublatency Inquiry\nTopic: ${title}\nName: ${name.trim()}\nEmail: ${email.trim()}\nTarget Environment: ${hardware}\nNotes: ${notes.trim() || 'None'}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="early-access-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <SublatencyLogo size={22} />
              <span className="font-[family-name:var(--font-display)] text-base font-semibold tracking-tight text-[#0A0A0A]">
                Sublatency
              </span>
            </div>
            <div>
              <h2 id="early-access-modal-title" className="text-lg font-semibold text-[#0A0A0A]">
                {title}
              </h2>
              <p className="text-xs text-[#71717A] mt-0.5">{subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] text-[#52525B] hover:text-[#0A0A0A] hover:bg-[#F9FAFB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {context.type === 'llms-spec' ? (
          <div className="space-y-4">
            <pre className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 text-xs font-mono text-[#0A0A0A] overflow-x-auto leading-relaxed">
              <code>{LLMS_TXT_SPEC}</code>
            </pre>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleCopyText(LLMS_TXT_SPEC)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0A0A0A] rounded-full hover:bg-[#27272A] transition-colors cursor-pointer"
              >
                {copiedSpec ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied spec</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy draft llms.txt</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#52525B] bg-white border border-[#E5E7EB] rounded-full hover:text-[#0A0A0A] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : submitted ? (
          <div className="space-y-4">
            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 space-y-2">
              <p className="text-sm font-semibold text-[#0A0A0A]">
                Inquiry brief prepared
              </p>
              <p className="text-xs text-[#52525B] leading-relaxed">
                This public beta site runs purely in the browser without a mail relay or billing
                backend. Copy your structured inquiry summary below to keep on record.
              </p>
              <pre className="mt-2 bg-white border border-[#E5E7EB] rounded-lg p-3 text-xs font-mono text-[#0A0A0A] whitespace-pre-wrap">
                {inquirySummary}
              </pre>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleCopyText(inquirySummary)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-[#0A0A0A] rounded-full hover:bg-[#27272A] transition-colors cursor-pointer"
              >
                {copiedSpec ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied brief</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy inquiry summary</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#52525B] bg-white border border-[#E5E7EB] rounded-full hover:text-[#0A0A0A] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="ea-name" className="block text-xs font-medium text-[#0A0A0A] mb-1.5">
                  Name
                </label>
                <input
                  id="ea-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full px-3 py-2 text-sm text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>
              <div>
                <label htmlFor="ea-email" className="block text-xs font-medium text-[#0A0A0A] mb-1.5">
                  Work Email
                </label>
                <input
                  id="ea-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full px-3 py-2 text-sm text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="ea-hardware" className="block text-xs font-medium text-[#0A0A0A] mb-1.5">
                Target Runtime / Hardware
              </label>
              <select
                id="ea-hardware"
                value={hardware}
                onChange={(e) => setHardware(e.target.value)}
                className="w-full px-3 py-2 text-sm text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#0A0A0A]"
              >
                <option value="ARM Edge / Linux">ARM Edge / Embedded Linux</option>
                <option value="iOS / Android Mobile">iOS / Android Mobile</option>
                <option value="Browser WebGPU">Browser WebGPU</option>
                <option value="Robotics / Field Gateway">Robotics / Field Gateway</option>
              </select>
            </div>

            <div>
              <label htmlFor="ea-notes" className="block text-xs font-medium text-[#0A0A0A] mb-1.5">
                Workload &amp; Connectivity Notes
              </label>
              <textarea
                id="ea-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe your multimodal agent requirements (voice, vision, offline sync)..."
                className="w-full px-3 py-2 text-sm text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-[#0A0A0A] resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#DC2626]">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#F0F0F0]">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#52525B] bg-white border border-[#E5E7EB] rounded-full hover:text-[#0A0A0A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-medium text-white bg-[#0A0A0A] rounded-full hover:bg-[#27272A] transition-colors cursor-pointer"
              >
                Prepare inquiry →
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
