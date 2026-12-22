import React from 'react';
import { ArrowRight, Leaf, ShieldCheck, Ticket, TrendingDown } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/mockSwiggyData';
import { usePocketPass } from '../context/PocketPassContext';
import { formatRupees } from '../lib/swiggyMcp';

export const HeroStrip: React.FC = () => {
  const {
    isOpsView,
    setIsOpsView,
    selectedHostel,
    budgetRemaining,
    dailySafeSpend,
    creditsRemaining,
    creditsTotal,
    totalStudentSavings,
    foodSavedKg,
    setActiveTab,
  } = usePocketPass();

  if (isOpsView) {
    return (
      <section className="relative overflow-hidden bg-[#1B1C24] text-white">
        <div
          className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#FF5200]/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFB490]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Swiggy Internal Ops &amp; Partner Analytics
            </div>
            <h1 className="mt-3 text-[26px] font-extrabold leading-tight tracking-tight sm:text-[32px]">
              Ecosystem Impact — Live Session Telemetry
            </h1>
            <p className="mt-1.5 text-[14px] text-white/75">
              Every order, top-up, rescue claim, and gate batch locked in Aarav&apos;s student session
              updates unit economics, kitchen prep batches, and rider routing below in real time.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpsView(false)}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#FF5200] px-5 py-2.5 text-[13px] font-extrabold text-white shadow-lg shadow-[#FF5200]/30 transition hover:bg-[#E54900] md:self-center"
          >
            Back to Student App
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-[#FF5200] text-white">
      {/* Subtle Swiggy hero depth accents */}
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-[#FF884D]/45 blur-2xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/18 px-3 py-1 text-[12px] font-bold backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#9EFFC9]" />
              {STUDENT_PROFILE.name} · {selectedHostel.name} · {STUDENT_PROFILE.planName}
            </div>
            <h1 className="mt-3 text-[28px] font-extrabold leading-[1.12] tracking-tight sm:text-[36px]">
              Eat well on a broke-week budget. Swiggy it smarter.
            </h1>
            <p className="mt-2 text-[14px] font-medium text-white/90 sm:text-[15px]">
              All-inclusive prices with auto-applied coupons, prepaid mess-skip credits at{' '}
              <span className="font-extrabold">₹125 flat</span>, and closing-hour rescue boxes.
            </p>
          </div>

          {/* 3 Clean Swiggy-Style White Quick-Stat Bento Mini-Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:w-[460px] lg:shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('finder')}
              className="group rounded-2xl bg-white p-3 text-left text-[#1B1C24] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 sm:p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#686B78] sm:text-[11px]">
                  Safe / Day
                </span>
                <TrendingDown className="h-4 w-4 text-[#FF5200]" />
              </div>
              <p className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#1B1C24] tabular-nums sm:text-[24px]">
                {formatRupees(dailySafeSpend)}
              </p>
              <span className="mt-1 inline-block rounded-full bg-[#FFEDE3] px-2 py-0.5 text-[10px] font-extrabold text-[#FF5200] tabular-nums">
                {formatRupees(budgetRemaining)} left
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('wallet')}
              className="group rounded-2xl bg-white p-3 text-left text-[#1B1C24] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 sm:p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#686B78] sm:text-[11px]">
                  Credits
                </span>
                <Ticket className="h-4 w-4 text-[#FF5200]" />
              </div>
              <p className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#1B1C24] tabular-nums sm:text-[24px]">
                {creditsRemaining}/{creditsTotal}
              </p>
              <span className="mt-1 inline-block rounded-full bg-[#FFEDE3] px-2 py-0.5 text-[10px] font-extrabold text-[#FF5200]">
                ₹0 fees flat
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('rescue')}
              className="group rounded-2xl bg-white p-3 text-left text-[#1B1C24] shadow-lg shadow-black/10 transition hover:-translate-y-0.5 sm:p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#686B78] sm:text-[11px]">
                  Saved
                </span>
                <Leaf className="h-4 w-4 text-[#1BA672]" />
              </div>
              <p className="mt-1.5 text-[20px] font-extrabold tracking-tight text-[#1BA672] tabular-nums sm:text-[24px]">
                {formatRupees(totalStudentSavings)}
              </p>
              <span className="mt-1 inline-block rounded-full bg-[#E8F7F1] px-2 py-0.5 text-[10px] font-extrabold text-[#1BA672] tabular-nums">
                {foodSavedKg.toFixed(1)} kg rescued
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
