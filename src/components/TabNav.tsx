import React from 'react';
import { CalendarCheck2, Flame, SlidersHorizontal } from 'lucide-react';
import { usePocketPass } from '../context/PocketPassContext';
import { AppTab } from '../types/pocketpass';

export const TabNav: React.FC = () => {
  const { activeTab, setActiveTab, creditsRemaining, flaggedSlotIds, lockedBatches, rescueDeals } =
    usePocketPass();

  const pendingSkipCount = flaggedSlotIds.filter((id) => !lockedBatches[id]).length;
  const availableRescueBoxes = rescueDeals.reduce((sum, d) => sum + d.boxesLeft, 0);

  const tabs: {
    id: AppTab;
    label: string;
    shortLabel: string;
    subtitle: string;
    icon: React.FC<{ className?: string }>;
    badge?: string;
  }[] = [
    {
      id: 'finder',
      label: 'Broke-Week Finder',
      shortLabel: 'Finder',
      subtitle: 'Reverse-Budget AI',
      icon: SlidersHorizontal,
    },
    {
      id: 'wallet',
      label: 'Mess-Skip Wallet',
      shortLabel: 'Wallet',
      subtitle: `${creditsRemaining} credits ready`,
      icon: CalendarCheck2,
      badge: pendingSkipCount > 0 ? `${pendingSkipCount} skips` : undefined,
    },
    {
      id: 'rescue',
      label: 'Rescue Deals',
      shortLabel: 'Rescue',
      subtitle: 'Closing-hour surplus',
      icon: Flame,
      badge: `${availableRescueBoxes} left`,
    },
  ];

  return (
    <>
      {/* Desktop Segmented Control */}
      <div className="hidden md:block">
        <div
          role="tablist"
          aria-label="PocketPass Features"
          className="inline-grid w-full max-w-3xl grid-cols-3 gap-1.5 rounded-2xl border border-black/[0.06] bg-white p-1.5 shadow-sm"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-between gap-2 rounded-xl px-4 py-3 text-left transition-all duration-200 ${
                  active
                    ? 'bg-[#FF5200] text-white shadow-md shadow-[#FF5200]/25'
                    : 'text-[#3D4152] hover:bg-[#FDF5EE] hover:text-[#1B1C24]'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                      active ? 'bg-white/20 text-white' : 'bg-[#FFEDE3] text-[#FF5200]'
                    }`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-extrabold leading-tight">
                      {tab.label}
                    </p>
                    <p
                      className={`mt-0.5 truncate text-[11px] font-medium ${
                        active ? 'text-white/85' : 'text-[#686B78]'
                      }`}
                    >
                      {tab.subtitle}
                    </p>
                  </div>
                </div>
                {tab.badge && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold tabular-nums ${
                      active
                        ? 'bg-white text-[#FF5200]'
                        : tab.id === 'rescue'
                        ? 'bg-[#E8F7F1] text-[#1BA672]'
                        : 'bg-[#FFEDE3] text-[#FF5200]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        aria-label="PocketPass Mobile Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/[0.08] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-extrabold transition ${
                  active ? 'text-[#FF5200]' : 'text-[#686B78]'
                }`}
              >
                {active && (
                  <span className="absolute top-0 h-[3px] w-10 rounded-b-full bg-[#FF5200]" />
                )}
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {tab.badge && (
                    <span className="absolute -right-3.5 -top-1.5 rounded-full bg-[#FF5200] px-1.5 py-0.2 text-[9px] font-extrabold text-white tabular-nums">
                      {tab.id === 'rescue' ? availableRescueBoxes : pendingSkipCount}
                    </span>
                  )}
                </div>
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
