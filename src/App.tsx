/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ConnectAgent } from './components/ConnectAgent';
import { LiveEdgeSimulator } from './components/LiveEdgeSimulator';
import { UseCaseShowcase } from './components/UseCaseShowcase';
import { ArchitectureGrid } from './components/ArchitectureGrid';
import { ArchitectureDiagram } from './components/ArchitectureDiagram';
import { BenchmarksSection } from './components/BenchmarksSection';
import { PricingSection } from './components/PricingSection';
import { Footer } from './components/Footer';
import { ApiKeyModal } from './components/ApiKeyModal';
import { EarlyAccessModal, type EarlyAccessContext } from './components/EarlyAccessModal';
import type { PricingTier } from './data/sublatency';

export default function App() {
  const [apiKeyModalOpen, setApiKeyModalOpen] = useState(false);
  const [earlyAccessContext, setEarlyAccessContext] = useState<EarlyAccessContext | null>(null);

  const handleOpenTierModal = (tier: PricingTier) => {
    setEarlyAccessContext({ type: 'tier', tier });
  };

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] overflow-x-hidden flex flex-col">
      <Header
        onOpenApiKeyModal={() => setApiKeyModalOpen(true)}
        onOpenRepositoryModal={() => setEarlyAccessContext({ type: 'repository' })}
      />

      <main className="flex-1">
        <Hero
          onOpenApiKeyModal={() => setApiKeyModalOpen(true)}
          onOpenFounderModal={() => setEarlyAccessContext({ type: 'founder' })}
        />

        <ConnectAgent
          onOpenLlmsSpecModal={() => setEarlyAccessContext({ type: 'llms-spec' })}
        />

        <LiveEdgeSimulator />

        <UseCaseShowcase />

        <ArchitectureGrid />

        <ArchitectureDiagram />

        <BenchmarksSection />

        <PricingSection onSelectTier={handleOpenTierModal} />
      </main>

      <Footer
        onOpenRepositoryModal={() => setEarlyAccessContext({ type: 'repository' })}
        onOpenLlmsSpecModal={() => setEarlyAccessContext({ type: 'llms-spec' })}
      />

      <ApiKeyModal
        isOpen={apiKeyModalOpen}
        onClose={() => setApiKeyModalOpen(false)}
        onRequestEarlyAccess={() => setEarlyAccessContext({ type: 'founder' })}
      />

      <EarlyAccessModal
        context={earlyAccessContext}
        onClose={() => setEarlyAccessContext(null)}
      />
    </div>
  );
}
