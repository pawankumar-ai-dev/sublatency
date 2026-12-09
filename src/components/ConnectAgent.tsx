import { useState, type KeyboardEvent } from 'react';
import { Check, Copy, FileText } from 'lucide-react';

interface ConnectAgentProps {
  onOpenLlmsSpecModal: () => void;
}

type ConnectTab = 'cli' | 'llms';

export function ConnectAgent({ onOpenLlmsSpecModal }: ConnectAgentProps) {
  const [activeTab, setActiveTab] = useState<ConnectTab>('cli');
  const [copiedKey, setCopiedKey] = useState<ConnectTab | null>(null);

  const cliCommand = 'npm install sublatency';
  const llmsConnectionText = 'Connect to Sublatency — https://sublatency.ai';

  const handleCopy = async (text: string, key: ConnectTab) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: ConnectTab) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveTab(current === 'cli' ? 'llms' : 'cli');
    }
  };

  return (
    <section id="connect" className="pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white border border-[#E5E7EB] rounded-xl p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#F0F0F0]">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-[#0A0A0A]">
              Connect Your Agent
            </h2>
            <p className="text-xs text-[#71717A] mt-0.5">
              Developer integration preview for TypeScript SDK and agent discovery
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Agent connection methods"
            className="inline-flex items-center p-1 bg-[#F3F4F6] border border-[#E5E7EB] rounded-lg self-start sm:self-auto"
          >
            <button
              type="button"
              role="tab"
              id="tab-cli"
              aria-selected={activeTab === 'cli'}
              aria-controls="panel-cli"
              onClick={() => setActiveTab('cli')}
              onKeyDown={(e) => handleTabKeyDown(e, 'cli')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0A0A0A] ${
                activeTab === 'cli'
                  ? 'bg-white text-[#0A0A0A] border border-[#E5E7EB]'
                  : 'text-[#52525B] hover:text-[#0A0A0A] border border-transparent'
              }`}
            >
              CLI / SDK
            </button>
            <button
              type="button"
              role="tab"
              id="tab-llms"
              aria-selected={activeTab === 'llms'}
              aria-controls="panel-llms"
              onClick={() => setActiveTab('llms')}
              onKeyDown={(e) => handleTabKeyDown(e, 'llms')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0A0A0A] ${
                activeTab === 'llms'
                  ? 'bg-white text-[#0A0A0A] border border-[#E5E7EB]'
                  : 'text-[#52525B] hover:text-[#0A0A0A] border border-transparent'
              }`}
            >
              AI Agent (llms.txt)
            </button>
          </div>
        </div>

        <div className="pt-5">
          {activeTab === 'cli' ? (
            <div role="tabpanel" id="panel-cli" aria-labelledby="tab-cli" className="space-y-3">
              <div className="flex items-center justify-between gap-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-4 py-3.5">
                <code className="text-sm text-[#0A0A0A] overflow-x-auto whitespace-nowrap">
                  <span className="text-[#71717A] select-none mr-2">$</span>
                  {cliCommand}
                </code>

                <button
                  type="button"
                  onClick={() => handleCopy(cliCommand, 'cli')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-md hover:bg-[#F3F4F6] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  aria-label="Copy npm install command"
                >
                  {copiedKey === 'cli' ? (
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
              <p className="text-xs text-[#71717A]">
                Preview SDK package identifier · Not yet published to npm registry.
              </p>
            </div>
          ) : (
            <div role="tabpanel" id="panel-llms" aria-labelledby="tab-llms" className="space-y-4">
              <div className="flex items-center justify-between gap-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-4 py-3.5">
                <code className="text-sm text-[#0A0A0A] overflow-x-auto whitespace-nowrap">
                  {llmsConnectionText}
                </code>

                <button
                  type="button"
                  onClick={() => handleCopy(llmsConnectionText, 'llms')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0A0A0A] bg-white border border-[#E5E7EB] rounded-md hover:bg-[#F3F4F6] transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
                  aria-label="Copy agent connection instruction"
                >
                  {copiedKey === 'llms' ? (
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

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52525B]">
                  <span className="text-[#71717A]">Intended integration targets:</span>
                  <span className="font-medium text-[#0A0A0A]">Claude</span>
                  <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
                  <span className="font-medium text-[#0A0A0A]">Cursor</span>
                  <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
                  <span className="font-medium text-[#0A0A0A]">OpenAI</span>
                  <span aria-hidden="true" className="text-[#D4D4D8]">·</span>
                  <span className="font-medium text-[#0A0A0A]">Gemini</span>
                </div>

                <button
                  type="button"
                  onClick={onOpenLlmsSpecModal}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  <FileText className="w-3.5 h-3.5 text-[#52525B]" />
                  <span>Inspect draft spec</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
