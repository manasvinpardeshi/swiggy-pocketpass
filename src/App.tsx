import React from 'react';
import { BrokeWeekFinder } from './components/BrokeWeekFinder';
import { CheckoutDrawer } from './components/CheckoutDrawer';
import { EcosystemImpactView } from './components/EcosystemImpactView';
import { Footer } from './components/Footer';
import { HeroStrip } from './components/HeroStrip';
import { MessSkipWallet } from './components/MessSkipWallet';
import { Navbar } from './components/Navbar';
import { RescueDeals } from './components/RescueDeals';
import { TabNav } from './components/TabNav';
import { ToastContainer } from './components/ToastContainer';
import { PocketPassProvider, usePocketPass } from './context/PocketPassContext';

const PocketPassShell: React.FC = () => {
  const { activeTab, isOpsView } = usePocketPass();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8FA] text-[#1B1C24]">
      <Navbar />
      <HeroStrip />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 sm:px-6 lg:px-8">
        {isOpsView ? (
          <EcosystemImpactView />
        ) : (
          <div className="space-y-6">
            <TabNav />

            <div className="animate-fade-up" key={activeTab}>
              {activeTab === 'finder' && <BrokeWeekFinder />}
              {activeTab === 'wallet' && <MessSkipWallet />}
              {activeTab === 'rescue' && <RescueDeals />}
            </div>
          </div>
        )}
      </main>

      <Footer />
      <CheckoutDrawer />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <PocketPassProvider>
      <PocketPassShell />
    </PocketPassProvider>
  );
}

export default App;
