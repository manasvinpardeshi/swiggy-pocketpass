import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Zap,
} from 'lucide-react';
import { CATEGORY_QUICK_STRIP, MOOD_CHIPS } from '../data/mockSwiggyData';
import { usePocketPass } from '../context/PocketPassContext';
import { formatRupees } from '../lib/swiggyMcp';
import { MoodTag } from '../types/pocketpass';
import { MealCard } from './MealCard';

export const BrokeWeekFinder: React.FC = () => {
  const { meals, openCheckout } = usePocketPass();

  const [priceCeiling, setPriceCeiling] = useState(140);
  const [activeChip, setActiveChip] = useState<MoodTag>('All');
  const [dinnerPresetActive, setDinnerPresetActive] = useState(false);

  const filteredMeals = useMemo(() => {
    return meals
      .filter((meal) => meal.bill.finalTotal <= priceCeiling)
      .filter((meal) => {
        if (activeChip === 'All') return true;
        if (activeChip === 'Veg Only') return meal.diet === 'veg';
        return meal.tags.includes(activeChip);
      })
      .sort((a, b) => a.bill.finalTotal - b.bill.finalTotal);
  }, [meals, priceCeiling, activeChip]);

  const sliderPct = ((priceCeiling - 90) / (250 - 90)) * 100;

  const applyDinnerPreset = () => {
    setPriceCeiling(140);
    setActiveChip('All');
    setDinnerPresetActive(true);
    window.setTimeout(() => setDinnerPresetActive(false), 2600);
  };

  return (
    <div className="space-y-6">
      {/* Reverse-Budget Controller Bento Box */}
      <section className="rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFEDE3] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#FF5200]">
              <SlidersHorizontal className="h-3 w-3" />
              Hard All-Inclusive Ceiling
            </div>
            <h2 className="mt-2 text-[22px] font-extrabold tracking-tight text-[#1B1C24] sm:text-[24px]">
              What&apos;s your final checkout budget?
            </h2>
            <p className="mt-0.5 text-[13px] font-medium text-[#686B78]">
              Filters strictly by{' '}
              <span className="font-bold text-[#3D4152]">
                Dish + GST + Packaging + Delivery − Best Coupon
              </span>
              . Zero checkout surprises.
            </p>
          </div>

          <button
            type="button"
            onClick={applyDinnerPreset}
            className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#FF5200]/25 bg-[#FDF5EE] px-4 py-2.5 text-[13px] font-extrabold text-[#FF5200] transition hover:bg-[#FF5200] hover:text-white hover:shadow-md hover:shadow-[#FF5200]/20 lg:self-center"
          >
            <Zap className="h-4 w-4" />
            Try: ₹140 Broke-Week Dinner
          </button>
        </div>

        {/* Slider Track + Big Live Counter */}
        <div className="mt-6 grid gap-5 rounded-2xl border border-[#FF5200]/12 bg-[#FDF5EE] p-4 sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[12px] font-extrabold uppercase tracking-wider text-[#686B78]">
                Max Final Price
              </span>
              <span className="text-[28px] font-extrabold leading-none tracking-tight text-[#FF5200] tabular-nums sm:text-[32px]">
                {formatRupees(priceCeiling)}
              </span>
            </div>

            <div className="mt-4">
              <input
                type="range"
                min={90}
                max={250}
                step={2}
                value={priceCeiling}
                onChange={(e) => setPriceCeiling(Number(e.target.value))}
                aria-label="Maximum all-inclusive meal price in rupees"
                className="swiggy-slider"
                style={{
                  background: `linear-gradient(to right, #FF5200 0%, #FF5200 ${sliderPct}%, #E5D5CA ${sliderPct}%, #E5D5CA 100%)`,
                }}
              />
              <div className="mt-2 flex justify-between text-[11px] font-bold text-[#686B78] tabular-nums">
                <span>₹90</span>
                <span>₹140</span>
                <span>₹190</span>
                <span>₹250</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm border border-black/[0.05] lg:min-w-[210px] lg:flex-col lg:items-start lg:gap-1">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#1BA672]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified Matches
            </div>
            <p className="text-[20px] font-extrabold leading-tight text-[#1B1C24] tabular-nums lg:text-[24px]">
              {filteredMeals.length}{' '}
              <span className="text-[13px] font-bold text-[#686B78]">
                of {meals.length} meals
              </span>
            </p>
            <p className="hidden text-[11.5px] font-medium text-[#686B78] tabular-nums lg:block">
              Strictly under {formatRupees(priceCeiling)} all-in
            </p>
          </div>
        </div>

        {/* Toggleable Mood & Diet Chips */}
        <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-1">
          {MOOD_CHIPS.map((chip) => {
            const active = activeChip === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => setActiveChip(chip)}
                className={`shrink-0 rounded-full border px-4 py-2 text-[12.5px] font-bold transition-all ${
                  active
                    ? 'border-[#FF5200] bg-[#FF5200] text-white shadow-sm shadow-[#FF5200]/20'
                    : 'border-black/[0.08] bg-white text-[#3D4152] hover:border-[#FF5200]/30 hover:bg-[#FDF5EE]'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>
      </section>

      {/* Circular Dish Strip — Directly echoing Screenshot 2 ("Order our best food options") */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[17px] font-extrabold tracking-tight text-[#1B1C24]">
            Quick campus cravings
          </h3>
          {activeChip !== 'All' && (
            <button
              type="button"
              onClick={() => setActiveChip('All')}
              className="text-[12px] font-bold text-[#FF5200] hover:underline"
            >
              Clear filter
            </button>
          )}
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:gap-5">
          {CATEGORY_QUICK_STRIP.map((cat) => {
            const selected = activeChip === cat.tag;
            return (
              <button
                key={cat.label}
                type="button"
                onClick={() => setActiveChip(cat.tag)}
                className="group flex shrink-0 flex-col items-center gap-2 focus:outline-none"
              >
                <div
                  className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 shadow-sm transition-transform duration-200 group-hover:scale-105 sm:h-18 sm:w-18 ${
                    selected ? 'border-[#FF5200] ring-2 ring-[#FF5200]/20' : 'border-white'
                  }`}
                  style={{ backgroundColor: cat.bg }}
                >
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.label}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-[26px]" role="img" aria-label={cat.label}>
                      {cat.emoji}
                    </span>
                  )}
                </div>
                <span
                  className={`text-[12px] font-bold ${
                    selected ? 'text-[#FF5200]' : 'text-[#3D4152]'
                  }`}
                >
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Meal Grid */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h3 className="text-[19px] font-extrabold tracking-tight text-[#1B1C24]">
              Meals under {formatRupees(priceCeiling)} all-in
            </h3>
            {dinnerPresetActive && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFEDE3] px-2.5 py-0.5 text-[11px] font-extrabold text-[#FF5200]">
                <Sparkles className="h-3 w-3" />
                Broke-Week Dinner picks highlighted
              </span>
            )}
          </div>
          <span className="text-[12px] font-semibold text-[#686B78] tabular-nums">
            Sorted: Lowest final bill first
          </span>
        </div>

        {filteredMeals.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-black/15 bg-white px-6 py-14 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFEDE3] text-[#FF5200]">
              <RotateCcw className="h-6 w-6" />
            </span>
            <h4 className="mt-4 text-[17px] font-extrabold text-[#1B1C24]">
              No meals fit under {formatRupees(priceCeiling)} with this filter
            </h4>
            <p className="mt-1 max-w-md text-[13px] text-[#686B78]">
              Try nudging your ceiling to ₹140 or resetting the mood chip to unlock verified
              hostel combos.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setPriceCeiling(140)}
                className="rounded-full bg-[#FF5200] px-5 py-2.5 text-[13px] font-extrabold text-white shadow-sm transition hover:bg-[#E54900]"
              >
                Bump Ceiling to ₹140
              </button>
              <button
                type="button"
                onClick={() => setActiveChip('All')}
                className="rounded-full border border-black/10 bg-white px-5 py-2.5 text-[13px] font-bold text-[#3D4152] hover:bg-[#F8F8FA]"
              >
                Show All Tags
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMeals.map((meal) => (
              <MealCard
                key={meal.id}
                meal={meal}
                highlighted={dinnerPresetActive && Boolean(meal.isDinnerPick)}
                onAddToCart={openCheckout}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
