import React from 'react';
import {
  CheckCircle2,
  Clock,
  Flame,
  Leaf,
  MapPin,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { usePocketPass } from '../context/PocketPassContext';
import { formatRupees } from '../lib/swiggyMcp';
import { DishVisual } from './DishVisual';
import { VegBadge } from './VegBadge';

function formatCountdown(initialMinutes: number, secondsElapsed: number): string {
  const totalSeconds = Math.max(0, initialMinutes * 60 - secondsElapsed);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}m ${secs.toString().padStart(2, '0')}s`;
}

export const RescueDeals: React.FC = () => {
  const { rescueDeals, secondsElapsed, foodSavedKg, claimedRescueIds, claimRescueDeal } =
    usePocketPass();

  const totalClaimedThisSession = Object.values(claimedRescueIds).reduce((a, b) => a + b, 0);
  const impactPercent = Math.min(100, Math.round((foodSavedKg / 4) * 100));

  return (
    <div className="space-y-6">
      {/* Sustainability & Closing-Hour Hero Card */}
      <section className="rounded-3xl border border-[#1BA672]/20 bg-gradient-to-br from-[#E8F7F1] via-[#F2FBF7] to-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1BA672] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              <Flame className="h-3.5 w-3.5" />
              Closing-Hour Surplus · 9:30 PM – 11:00 PM
            </div>
            <h2 className="mt-2.5 text-[24px] font-extrabold tracking-tight text-[#1B1C24] sm:text-[28px]">
              Rescue fresh café boxes at 40–50% off
            </h2>
            <p className="mt-1 text-[13.5px] font-medium text-[#3D4152]">
              Partner cafés near Shivaji Nagar &amp; FC Road clear unsold evening bakes and fresh
              prep bowls instead of tossing them. Claiming deducts straight from your Budget Pacer.
            </p>
          </div>

          {/* Live Sustainability Impact Counter */}
          <div className="rounded-2xl border border-[#1BA672]/25 bg-white p-4 shadow-sm lg:min-w-[280px]">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold uppercase tracking-wider text-[#147A53]">
                <Leaf className="h-4 w-4 text-[#1BA672]" />
                Food Saved This Month
              </span>
              {totalClaimedThisSession > 0 && (
                <span className="rounded-full bg-[#FFEDE3] px-2 py-0.5 text-[10px] font-extrabold text-[#FF5200] tabular-nums">
                  +{totalClaimedThisSession} claimed
                </span>
              )}
            </div>
            <p className="mt-1.5 text-[30px] font-extrabold leading-none tracking-tight text-[#1B1C24] tabular-nums">
              {foodSavedKg.toFixed(1)}{' '}
              <span className="text-[15px] font-bold text-[#1BA672]">kg saved</span>
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E8F7F1]">
              <div
                className="h-full rounded-full bg-[#1BA672] transition-all duration-500"
                style={{ width: `${impactPercent}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] font-semibold text-[#686B78] tabular-nums">
              ≈ {Math.round(foodSavedKg * 2.5)} kg CO₂ prevented · Monthly campus goal: 4.0 kg
            </p>
          </div>
        </div>
      </section>

      {/* Rescue Box Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {rescueDeals.map((deal) => {
          const soldOut = deal.boxesLeft <= 0;
          const claimedCount = claimedRescueIds[deal.id] || 0;
          const countdown = formatCountdown(deal.initialMinutesLeft, secondsElapsed);

          return (
            <article
              key={deal.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[0.06]"
            >
              <div className="relative h-48 overflow-hidden bg-[#FDF5EE]">
                <DishVisual
                  image={deal.image}
                  alt={deal.boxTitle}
                  category={deal.boxTitle}
                  gradientFrom={deal.gradientFrom}
                  gradientTo={deal.gradientTo}
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                  aria-hidden="true"
                />

                {/* Top Badges: Discount & Live Countdown */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-[#FF5200] px-2.5 py-1 text-[11px] font-extrabold text-white shadow-sm tabular-nums">
                    {deal.discountPct}% OFF
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1B1C24]/88 px-2.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm tabular-nums">
                    <Clock className="h-3 w-3 text-[#FFB490]" />
                    Closes in {countdown}
                  </span>
                </div>

                {/* Bottom Overlay */}
                <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-extrabold">{deal.cafeName}</p>
                    <p className="flex items-center gap-1 text-[11.5px] font-medium text-white/90">
                      <MapPin className="h-3 w-3 shrink-0" />
                      {deal.area} · {deal.distanceKm} km · {deal.pickupWindow}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1BA672] px-2 py-0.5 text-[11px] font-extrabold text-white tabular-nums">
                    {deal.rating.toFixed(1)}
                    <Star className="h-2.5 w-2.5 fill-white" />
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <VegBadge diet={deal.diet} showLabel />
                    <span className="rounded-full bg-[#E8F7F1] px-2 py-0.5 text-[10.5px] font-extrabold text-[#147A53] tabular-nums">
                      Saves {deal.weightKg.toFixed(2)} kg
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums ${
                      soldOut
                        ? 'bg-black/5 text-[#686B78]'
                        : deal.boxesLeft <= 2
                        ? 'bg-[#FEF2F2] text-[#B91C1C]'
                        : 'bg-[#FFEDE3] text-[#FF5200]'
                    }`}
                  >
                    {soldOut
                      ? 'Sold out'
                      : `${deal.boxesLeft} ${deal.boxesLeft === 1 ? 'box' : 'boxes'} left`}
                  </span>
                </div>

                <h3 className="mt-2.5 text-[17px] font-extrabold tracking-tight text-[#1B1C24]">
                  {deal.boxTitle}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-[#686B78]">{deal.contents}</p>

                <div className="mt-auto pt-4">
                  <div className="flex items-center justify-between gap-3 border-t border-dashed border-black/[0.08] pt-3.5">
                    <div className="tabular-nums">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-[#686B78]">
                        Rescue Price
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-[24px] font-extrabold leading-none text-[#1B1C24]">
                          {formatRupees(deal.rescuePrice)}
                        </span>
                        <span className="text-[13px] font-semibold text-[#686B78] line-through">
                          {formatRupees(deal.originalPrice)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={soldOut}
                      onClick={() => claimRescueDeal(deal)}
                      className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-[13px] font-extrabold transition ${
                        soldOut
                          ? 'cursor-not-allowed bg-black/5 text-[#686B78]'
                          : 'bg-[#1BA672] text-white shadow-sm shadow-[#1BA672]/25 hover:bg-[#158F62] active:scale-[0.98]'
                      }`}
                    >
                      {soldOut ? (
                        'All Claimed'
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" />
                          Claim Rescue Box
                        </>
                      )}
                    </button>
                  </div>

                  {claimedCount > 0 && (
                    <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#E8F7F1] px-3 py-2 text-[12px] font-extrabold text-[#147A53]">
                      <CheckCircle2 className="h-4 w-4 text-[#1BA672]" />
                      You claimed {claimedCount} {claimedCount === 1 ? 'box' : 'boxes'} · Deducted
                      from Budget Pacer
                      <Sparkles className="ml-auto h-3.5 w-3.5 text-[#1BA672]" />
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
