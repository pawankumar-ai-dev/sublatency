import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface JsonPreviewProps {
  data: Record<string, unknown>;
}

export function JsonPreview({ data }: JsonPreviewProps) {
  const [copied, setCopied] = useState(false);
  const formattedJson = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col h-full">
      <div className="px-4 py-3 border-b border-[#E5E7EB] flex items-center justify-between gap-3 bg-white">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#0A0A0A]">Technical Output</span>
          <span className="text-[11px] font-mono text-[#71717A]">application/json</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-[#52525B] bg-[#F9FAFB] border border-[#E5E7EB] rounded-md hover:text-[#0A0A0A] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          aria-label="Copy JSON output"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#0A0A0A]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy JSON</span>
            </>
          )}
        </button>
      </div>

      <pre className="p-4 sm:p-5 text-xs sm:text-[13px] leading-relaxed font-mono text-[#0A0A0A] overflow-x-auto flex-1 tabular-nums">
        <code>{formattedJson}</code>
      </pre>
    </div>
  );
}
