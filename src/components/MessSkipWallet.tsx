import React from 'react';
import {
  CheckCircle2,
  Clock,
  PlusCircle,
  ScanLine,
  Sparkles,
  Star,
  ThumbsDown,
  ThumbsUp,
  Ticket,
  Upload,
  Users,
} from 'lucide-react';
import {
  CREDIT_FLAT_PRICE,
  STUDENT_PROFILE,
  TOP_UP_PACK_CREDITS,
  TOP_UP_PACK_PRICE,
} from '../data/mockSwiggyData';
import { usePocketPass } from '../context/PocketPassContext';
import { DishVisual } from './DishVisual';
import { VegBadge } from './VegBadge';

export const MessSkipWallet: React.FC = () => {
  const {
    creditsRemaining,
    creditsTotal,
    topUpCredits,
    messMenu,
    flaggedSlotIds,
    toggleSkipSlot,
    isScanningMenu,
    hasScannedMenu,
    simulateMenuUpload,
    lockedBatches,
    lockHostelBatch,
    selectedHostel,
  } = usePocketPass();

  const flaggedSlots = messMenu.filter((s) => flaggedSlotIds.includes(s.id));
  const usedCount = creditsTotal - creditsRemaining;

  // Group mess menu into 7 days for crisp weekly table/grid layout
  const dayNames = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="space-y-6">
      {/* Prepaid Credit Wallet Hero Card — Swiggy Orange Bento Box */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#FF5200] via-[#FF5E14] to-[#E64300] p-5 text-white shadow-lg shadow-[#FF5200]/20 sm:p-7">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-white/12 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-20 left-10 h-48 w-48 rounded-full bg-black/10 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-sm">
              <Ticket className="h-3.5 w-3.5" />
              Prepaid Mess-Skip Wallet
            </div>
            <div className="mt-3 flex flex-wrap items-baseline gap-3 tabular-nums">
              <h2 className="text-[34px] font-extrabold leading-none tracking-tight sm:text-[42px]">
                {creditsRemaining} / {creditsTotal}
              </h2>
              <span className="text-[18px] font-bold text-white/90">Credits Remaining</span>
            </div>
            <p className="mt-2 text-[13.5px] font-semibold text-white/90">
              ₹{CREDIT_FLAT_PRICE} flat per meal · ₹0 fees · Expires in{' '}
              {STUDENT_PROFILE.expiresInDays} days
            </p>

            {/* Visual Row of Circular/Pill Meal Credit Tokens */}
            <div className="mt-5">
              <div className="flex flex-wrap items-center gap-2">
                {Array.from({ length: creditsTotal }).map((_, idx) => {
                  const isActive = idx < creditsRemaining;
                  return (
                    <span
                      key={idx}
                      title={
                        isActive
                          ? `Credit #${idx + 1} — Ready to redeem (₹125 flat)`
                          : `Credit #${idx + 1} — Redeemed`
                      }
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border text-[12px] font-extrabold tabular-nums transition-all duration-300 ${
                        isActive
                          ? 'border-white/80 bg-white text-[#FF5200] shadow-md shadow-black/15'
                          : 'border-white/25 bg-white/12 text-white/50 line-through'
                      }`}
                    >
                      {isActive ? '₹' : '✓'}
                    </span>
                  );
                })}
              </div>
              <p className="mt-2 text-[11.5px] font-medium text-white/80 tabular-nums">
                {creditsRemaining} active tokens · {usedCount} redeemed this cycle · Hostel gate
                delivery included
              </p>
            </div>
          </div>

          {/* Right Action Panel */}
          <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/12 p-4 backdrop-blur-md sm:min-w-[270px]">
            <div className="flex items-center justify-between text-[12px] font-bold text-white/90">
              <span>Running low mid-month?</span>
              <span className="rounded-full bg-[#1BA672] px-2 py-0.5 text-[10px] font-extrabold text-white">
                SAVE ₹125+
              </span>
            </div>
            <p className="text-[12px] leading-snug text-white/80">
              Lock in 4 extra prepaid meals at zero delivery or packaging surcharge for{' '}
              {selectedHostel.name}.
            </p>
            <button
              type="button"
              onClick={topUpCredits}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-[13.5px] font-extrabold text-[#FF5200] shadow-md shadow-black/10 transition hover:bg-[#FDF5EE] active:scale-[0.98]"
            >
              <PlusCircle className="h-4.5 w-4.5" />
              Top Up {TOP_UP_PACK_CREDITS} Credits (₹{TOP_UP_PACK_PRICE})
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Weekly Mess Menu Parser */}
      <section className="relative overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm sm:p-6">
        {/* Scanning Overlay Animation */}
        {isScanningMenu && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/88 backdrop-blur-xs">
            <div className="relative h-24 w-48 overflow-hidden rounded-2xl border-2 border-[#FF5200] bg-[#FDF5EE] shadow-lg">
              <div className="animate-scan-sweep absolute inset-x-0 top-0 h-1.5 bg-[#FF5200] shadow-[0_0_16px_4px_rgba(255,82,0,0.55)]" />
              <div className="flex h-full flex-col justify-center gap-2 p-4 opacity-60">
                <div className="h-2.5 w-3/4 rounded bg-[#FF5200]/30" />
                <div className="h-2.5 w-1/2 rounded bg-[#FF5200]/20" />
                <div className="h-2.5 w-5/6 rounded bg-[#FF5200]/30" />
                <div className="h-2.5 w-2/3 rounded bg-[#FF5200]/20" />
              </div>
            </div>
            <p className="mt-4 inline-flex items-center gap-2 text-[14px] font-extrabold text-[#1B1C24]">
              <ScanLine className="h-4.5 w-4.5 animate-pulse text-[#FF5200]" />
              Parsing hostel mess menu PDF…
            </p>
            <p className="mt-1 text-[12px] font-medium text-[#686B78]">
              Detecting low-rated meals &amp; matching 1-credit combos
            </p>
          </div>
        )}

        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFEDE3] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FF5200]">
                <Sparkles className="h-3 w-3" />
                AI Menu Parser
              </span>
              {hasScannedMenu && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F7F1] px-2.5 py-0.5 text-[11px] font-extrabold text-[#147A53]">
                  <CheckCircle2 className="h-3 w-3 text-[#1BA672]" />
                  PDF synced · 14 slots parsed
                </span>
              )}
            </div>
            <h3 className="mt-2 text-[20px] font-extrabold tracking-tight text-[#1B1C24] sm:text-[22px]">
              Weekly Pune Hostel Mess Menu
            </h3>
            <p className="mt-0.5 text-[13px] text-[#686B78]">
              Tap <strong className="text-[#3D4152]">Skip (Thumbs Down)</strong> on any meal you
              want to replace with a flat{' '}
              <strong className="text-[#FF5200]">1-Credit (₹125)</strong> partner kitchen combo.
            </p>
          </div>

          <button
            type="button"
            onClick={simulateMenuUpload}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#FF5200]/30 bg-[#FDF5EE] px-4 py-2.5 text-[13px] font-extrabold text-[#FF5200] transition hover:bg-[#FF5200] hover:text-white md:self-center"
          >
            <Upload className="h-4 w-4" />
            Simulate Mess Menu Upload
          </button>
        </div>

        {/* 7-Day Interactive Grid */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {dayNames.map((day) => {
            const slots = messMenu.filter((m) => m.day === day);
            return (
              <div
                key={day}
                className="flex flex-col gap-2.5 rounded-2xl border border-black/[0.06] bg-[#F8F8FA] p-2.5"
              >
                <div className="px-1 pt-0.5 text-[12px] font-extrabold uppercase tracking-wider text-[#1B1C24]">
                  {day.slice(0, 3)}
                </div>

                {slots.map((slot) => {
                  const isSkipped = flaggedSlotIds.includes(slot.id);
                  const isLocked = Boolean(lockedBatches[slot.id]);

                  return (
                    <div
                      key={slot.id}
                      className={`flex flex-1 flex-col justify-between rounded-xl border p-2.5 transition-all ${
                        isLocked
                          ? 'border-[#1BA672]/40 bg-[#E8F7F1]'
                          : isSkipped
                          ? 'border-[#FF5200]/40 bg-[#FFEDE3]/70'
                          : 'border-black/[0.05] bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wide text-[#686B78]">
                            {slot.mealType}
                          </span>
                          {isLocked ? (
                            <span className="rounded bg-[#1BA672] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                              LOCKED
                            </span>
                          ) : isSkipped ? (
                            <span className="rounded bg-[#FF5200] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                              SKIP
                            </span>
                          ) : null}
                        </div>
                        <p className="mt-1 text-[12.5px] font-extrabold leading-snug text-[#1B1C24]">
                          {slot.menuItem}
                        </p>
                        <p className="mt-0.5 text-[10.5px] text-[#686B78] leading-snug">
                          {slot.sides}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSkipSlot(slot.id)}
                        className={`mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-extrabold transition ${
                          isLocked
                            ? 'bg-white text-[#147A53] ring-1 ring-[#1BA672]/30'
                            : isSkipped
                            ? 'bg-[#FF5200] text-white hover:bg-[#E54900]'
                            : 'bg-[#F8F8FA] text-[#3D4152] hover:bg-[#FFEDE3] hover:text-[#FF5200]'
                        }`}
                      >
                        {isLocked ? (
                          <>
                            <CheckCircle2 className="h-3 w-3" />
                            Batched
                          </>
                        ) : isSkipped ? (
                          <>
                            <ThumbsDown className="h-3 w-3" />
                            Skipped
                          </>
                        ) : (
                          <>
                            <ThumbsUp className="h-3 w-3 opacity-70" />
                            Skip Meal
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      {/* AI Auto-Match Suggestions for Flagged Skip Days */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-[20px] font-extrabold tracking-tight text-[#1B1C24]">
              AI Auto-Matches for Flagged Skip Days
            </h3>
            <p className="text-[13px] text-[#686B78]">
              Every combo below costs strictly <strong className="text-[#FF5200]">1 Credit (₹125 all-in)</strong> with{' '}
              <strong className="text-[#1BA672]">₹0 delivery fee</strong> via Hostel Gate Batch.
            </p>
          </div>
          <span className="rounded-full bg-[#FFEDE3] px-3 py-1 text-[12px] font-extrabold text-[#FF5200] tabular-nums">
            {flaggedSlots.length} {flaggedSlots.length === 1 ? 'skip day' : 'skip days'} active
          </span>
        </div>

        {flaggedSlots.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-black/15 bg-white p-10 text-center">
            <p className="text-[15px] font-extrabold text-[#1B1C24]">No mess meals flagged yet</p>
            <p className="mt-1 text-[13px] text-[#686B78]">
              Click <strong>Skip Meal</strong> on any day above to unlock curated ₹125 partner
              combos.
            </p>
          </div>
        ) : (
          flaggedSlots.map((slot) => {
            const locked = lockedBatches[slot.id];

            return (
              <div
                key={slot.id}
                className="rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm"
              >
                <div className="flex flex-col gap-2 border-b border-black/[0.06] pb-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[#1B1C24] px-2.5 py-1 text-[11px] font-extrabold text-white">
                        {slot.day} {slot.mealType}
                      </span>
                      <span className="text-[13.5px] font-extrabold text-[#FF5200]">
                        Skipping: {slot.menuItem}
                      </span>
                      {slot.skipReason && (
                        <span className="rounded-full bg-[#FDF5EE] px-2.5 py-0.5 text-[11px] font-semibold text-[#686B78]">
                          {slot.skipReason}
                        </span>
                      )}
                    </div>
                  </div>

                  {locked && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F7F1] px-3 py-1 text-[12px] font-extrabold text-[#147A53]">
                      <CheckCircle2 className="h-4 w-4 text-[#1BA672]" />
                      Confirmed · Joining {locked.neighborsJoined} hostel neighbors · ₹0 delivery fee
                    </span>
                  )}
                </div>

                {/* Curated 1-Credit Combo Cards */}
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {slot.matches.map((combo) => {
                    const isThisLocked = locked?.comboId === combo.id;
                    const batchTime = slot.mealType === 'Lunch' ? '1:15 PM' : '8:30 PM';
                    const joinedCount = Math.max(
                      combo.neighborsJoined,
                      selectedHostel.neighborsActive
                    );

                    return (
                      <div
                        key={combo.id}
                        className={`group flex flex-col justify-between rounded-2xl border p-3.5 transition ${
                          isThisLocked
                            ? 'border-[#1BA672] bg-[#E8F7F1]/55 ring-2 ring-[#1BA672]/20'
                            : 'border-black/[0.07] bg-[#F8F8FA]/70 hover:bg-white hover:shadow-md'
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#FDF5EE]">
                            <DishVisual
                              image={combo.image}
                              alt={combo.name}
                              category={combo.name}
                              gradientFrom={combo.gradientFrom}
                              gradientTo={combo.gradientTo}
                              compact
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <VegBadge diet={combo.diet} />
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#1BA672] px-1.5 py-0.5 text-[10px] font-extrabold text-white tabular-nums">
                                {combo.rating.toFixed(1)}
                                <Star className="h-2.5 w-2.5 fill-white" />
                              </span>
                            </div>
                            <h4 className="mt-1 text-[14px] font-extrabold leading-tight text-[#1B1C24]">
                              {combo.name}
                            </h4>
                            <p className="mt-0.5 truncate text-[11.5px] font-medium text-[#686B78]">
                              {combo.restaurant} · {combo.area}
                            </p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold">
                              <span className="rounded bg-[#FFEDE3] px-1.5 py-0.5 text-[#FF5200]">
                                1 Credit (₹125)
                              </span>
                              <span className="text-[#686B78] line-through tabular-nums">
                                ₹{combo.regularPrice}
                              </span>
                              <span className="rounded bg-white px-1.5 py-0.5 text-[#3D4152] tabular-nums">
                                {combo.proteinGrams}g protein
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 pt-3 border-t border-black/[0.06]">
                          {isThisLocked ? (
                            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1BA672] px-3 py-2.5 text-[12px] font-extrabold text-white">
                              <CheckCircle2 className="h-4 w-4" />
                              Confirmed · Joining {locked.neighborsJoined} hostel neighbors · ₹0 fee
                            </div>
                          ) : (
                            <button
                              type="button"
                              disabled={Boolean(locked)}
                              onClick={() => lockHostelBatch(slot, combo)}
                              className={`flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-[12px] font-extrabold transition ${
                                locked
                                  ? 'cursor-not-allowed bg-black/5 text-[#686B78]'
                                  : 'bg-[#FF5200] text-white shadow-sm shadow-[#FF5200]/20 hover:bg-[#E54900]'
                              }`}
                            >
                              <Clock className="h-3.5 w-3.5" />
                              Lock for Hostel Gate Batch ({batchTime})
                            </button>
                          )}

                          {!locked && (
                            <p className="mt-1.5 flex items-center justify-center gap-1 text-[10.5px] font-semibold text-[#686B78]">
                              <Users className="h-3 w-3 text-[#1BA672]" />
                              {joinedCount} neighbors already in this batch
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </section>
    </div>
  );
};
