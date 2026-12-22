import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  MapPin,
  ReceiptText,
  ShoppingBag,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react';
import { MealItem } from '../types/pocketpass';
import { formatRupees } from '../lib/swiggyMcp';
import { DishVisual } from './DishVisual';
import { VegBadge } from './VegBadge';

interface MealCardProps {
  meal: MealItem;
  highlighted?: boolean;
  onAddToCart: (meal: MealItem) => void;
}

export const MealCard: React.FC<MealCardProps> = ({ meal, highlighted = false, onAddToCart }) => {
  const [billOpen, setBillOpen] = useState(false);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/[0.06] ${
        highlighted
          ? 'animate-preset-pulse border-[#FF5200] ring-2 ring-[#FF5200]/20'
          : 'border-black/[0.06]'
      }`}
    >
      {/* Top Visual — Swiggy Dineout/Listing card aesthetic */}
      <div className="relative h-44 w-full overflow-hidden bg-[#FDF5EE]">
        <DishVisual
          image={meal.image}
          alt={meal.name}
          category={meal.shortCategory}
          gradientFrom={meal.gradientFrom}
          gradientTo={meal.gradientTo}
        />

        {/* Dark bottom gradient scrim matching screenshot 2 */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/28 to-transparent"
          aria-hidden="true"
        />

        {/* Top-left Final Coupon Pill / Dinner Pick */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-lg bg-[#FF5200] px-2 py-1 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
            {meal.bill.couponCode} · ₹{meal.bill.couponDiscount} OFF
          </span>
          {highlighted && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#1B1C24] px-2 py-1 text-[10px] font-extrabold text-white shadow-sm">
              <Sparkles className="h-3 w-3 text-[#FFB490]" />
              Best Value
            </span>
          )}
        </div>

        {/* Bottom overlay: Restaurant & Green Star Rating Pill */}
        <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between gap-2 text-white">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-extrabold leading-tight drop-shadow-sm">
              {meal.restaurant}
            </p>
            <p className="flex items-center gap-1 text-[11px] font-medium text-white/90">
              <MapPin className="h-3 w-3 shrink-0" />
              {meal.area} · {meal.distanceKm} km
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1BA672] px-2 py-0.5 text-[11px] font-extrabold text-white shadow-sm tabular-nums">
            {meal.rating.toFixed(1)}
            <Star className="h-2.5 w-2.5 fill-white text-white" />
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <VegBadge diet={meal.diet} />
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F8F8FA] px-2 py-0.5 text-[10px] font-bold text-[#3D4152] tabular-nums">
                <Clock className="h-3 w-3 text-[#FF5200]" />
                {meal.etaMins} min
              </span>
              <span className="rounded-full bg-[#F8F8FA] px-2 py-0.5 text-[10px] font-bold text-[#686B78] tabular-nums">
                {meal.proteinGrams}g protein
              </span>
            </div>
            <h3 className="mt-2 text-[16px] font-extrabold leading-snug tracking-tight text-[#1B1C24]">
              {meal.name}
            </h3>
          </div>
        </div>

        <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[#686B78]">
          {meal.description}
        </p>

        {/* All-Inclusive Price + Regular Strikethrough */}
        <div className="mt-3.5 flex items-end justify-between gap-2 border-t border-dashed border-black/[0.08] pt-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#686B78]">
              Final Checkout Price
            </p>
            <div className="mt-0.5 flex items-baseline gap-2 tabular-nums">
              <span className="text-[22px] font-extrabold leading-none text-[#1B1C24]">
                {formatRupees(meal.bill.finalTotal)}
              </span>
              <span className="text-[13px] font-semibold text-[#686B78] line-through">
                {formatRupees(meal.bill.regularTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(meal)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#FF5200] px-3.5 py-2 text-[12.5px] font-extrabold text-white shadow-sm shadow-[#FF5200]/20 transition hover:bg-[#E54900] active:scale-[0.98]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Order Now
          </button>
        </div>

        {/* Swiggy-style Green Savings Bar (echoing Dineout green offer strip) */}
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#E8F7F1] px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-extrabold text-[#147A53] tabular-nums">
            <Tag className="h-3.5 w-3.5 text-[#1BA672]" />
            Saved {formatRupees(meal.bill.couponDiscount)} vs regular checkout
          </span>
        </div>

        {/* Expandable Bill Math Toggle */}
        <button
          type="button"
          onClick={() => setBillOpen((prev) => !prev)}
          aria-expanded={billOpen}
          className="mt-2.5 flex w-full items-center justify-between rounded-xl border border-black/[0.06] bg-[#F8F8FA] px-3 py-2 text-[12px] font-bold text-[#3D4152] transition hover:border-[#FF5200]/25 hover:bg-[#FDF5EE] hover:text-[#FF5200]"
        >
          <span className="inline-flex items-center gap-1.5">
            <ReceiptText className="h-3.5 w-3.5" />
            View Bill Math
          </span>
          {billOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {/* Bill Math Breakdown Drawer */}
        {billOpen && (
          <div className="animate-fade-up mt-2 rounded-xl border border-[#FF5200]/15 bg-[#FDF5EE] p-3 text-[12px] tabular-nums">
            <div className="space-y-1.5 text-[#3D4152]">
              <div className="flex justify-between">
                <span>Base Price</span>
                <span className="font-semibold">{formatRupees(meal.bill.basePrice)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST &amp; Packaging</span>
                <span className="font-semibold">{formatRupees(meal.bill.gstAndPackaging)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold">{formatRupees(meal.bill.deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-[#1BA672]">
                <span className="font-bold">Coupon ({meal.bill.couponCode})</span>
                <span className="font-extrabold">−{formatRupees(meal.bill.couponDiscount)}</span>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-1.5 text-[13px] font-extrabold text-[#1B1C24]">
                <span>Final All-In Total</span>
                <span>{formatRupees(meal.bill.finalTotal)}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
