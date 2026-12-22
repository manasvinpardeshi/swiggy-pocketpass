import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Wallet,
  X,
} from 'lucide-react';
import { usePocketPass } from '../context/PocketPassContext';
import { calculateBillMath, formatRupees } from '../lib/swiggyMcp';
import { DishVisual } from './DishVisual';
import { VegBadge } from './VegBadge';

export const CheckoutDrawer: React.FC = () => {
  const {
    checkoutMeal,
    closeCheckout,
    placeFinderOrder,
    selectedHostel,
    budgetRemaining,
    daysLeft,
  } = usePocketPass();

  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [checkoutMeal?.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && checkoutMeal) {
        closeCheckout();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [checkoutMeal, closeCheckout]);

  if (!checkoutMeal) return null;

  const bill = calculateBillMath(checkoutMeal.bill, quantity);
  const projectedBudget = Math.max(0, budgetRemaining - bill.finalTotal);
  const projectedSafeSpend = Math.max(0, Math.round(projectedBudget / daysLeft));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-drawer-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#1B1C24]/50 backdrop-blur-[2px] transition-opacity"
        onClick={closeCheckout}
        aria-hidden="true"
      />

      {/* Slide-Over Swiggy Checkout Panel */}
      <div className="animate-drawer-in relative flex h-full w-full max-w-md flex-col bg-[#F8F8FA] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/[0.06] bg-white px-5 py-4">
          <div>
            <h2 id="checkout-drawer-title" className="text-[17px] font-extrabold text-[#1B1C24]">
              Secure Checkout
            </h2>
            <p className="text-[12px] font-medium text-[#686B78]">
              Auto-best coupon locked via PocketPass
            </p>
          </div>
          <button
            type="button"
            onClick={closeCheckout}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F8FA] text-[#3D4152] transition hover:bg-[#FFEDE3] hover:text-[#FF5200]"
            aria-label="Close checkout drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {/* Delivery Location */}
          <div className="flex items-start gap-3 rounded-2xl border border-black/[0.06] bg-white p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFEDE3] text-[#FF5200]">
              <MapPin className="h-4.5 w-4.5" />
            </span>
            <div>
              <p className="text-[13px] font-extrabold text-[#1B1C24]">{selectedHostel.name}</p>
              <p className="text-[12px] text-[#686B78]">
                {selectedHostel.gateLabel} · Delivery in {checkoutMeal.etaMins} mins
              </p>
            </div>
          </div>

          {/* Item Card + Quantity Stepper */}
          <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
            <div className="flex items-center gap-3.5">
              <div className="h-18 w-18 shrink-0 overflow-hidden rounded-xl bg-[#FDF5EE]">
                <DishVisual
                  image={checkoutMeal.image}
                  alt={checkoutMeal.name}
                  category={checkoutMeal.shortCategory}
                  gradientFrom={checkoutMeal.gradientFrom}
                  gradientTo={checkoutMeal.gradientTo}
                  compact
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <VegBadge diet={checkoutMeal.diet} />
                  <span className="truncate text-[11px] font-bold text-[#686B78]">
                    {checkoutMeal.restaurant}
                  </span>
                </div>
                <p className="mt-0.5 text-[14.5px] font-extrabold leading-tight text-[#1B1C24]">
                  {checkoutMeal.name}
                </p>
                <div className="mt-2.5 flex items-center justify-between">
                  <span className="text-[14px] font-extrabold text-[#1B1C24] tabular-nums">
                    {formatRupees(checkoutMeal.bill.basePrice * quantity)}
                  </span>
                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#1BA672]/30 bg-white px-1.5 py-1 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="flex h-6 w-6 items-center justify-center rounded-md text-[#1BA672] transition hover:bg-[#E8F7F1] disabled:opacity-40"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-4 text-center text-[13px] font-extrabold text-[#1BA672] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(4, q + 1))}
                      className="flex h-6 w-6 items-center justify-center rounded-md text-[#1BA672] transition hover:bg-[#E8F7F1]"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Live Auto-Applied Coupon Banner */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#1BA672]/25 bg-[#E8F7F1] p-4">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1BA672]" />
              <div>
                <p className="text-[13px] font-extrabold text-[#147A53]">
                  &apos;{bill.couponCode}&apos; auto-applied
                </p>
                <p className="text-[12px] font-medium text-[#147A53]/85 tabular-nums">
                  You save {formatRupees(bill.couponDiscount)} on this checkout
                </p>
              </div>
            </div>
            <Tag className="h-5 w-5 shrink-0 text-[#1BA672]" />
          </div>

          {/* Full Bill Details */}
          <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
            <h3 className="text-[13px] font-extrabold text-[#1B1C24]">Bill Details</h3>
            <div className="mt-3 space-y-2 text-[13px] tabular-nums">
              <div className="flex justify-between text-[#3D4152]">
                <span>Item Total</span>
                <span className="font-semibold">{formatRupees(bill.basePrice)}</span>
              </div>
              <div className="flex justify-between text-[#3D4152]">
                <span>GST &amp; Restaurant Packaging</span>
                <span className="font-semibold">{formatRupees(bill.gstAndPackaging)}</span>
              </div>
              <div className="flex justify-between text-[#3D4152]">
                <span>Delivery Partner Fee ({checkoutMeal.distanceKm} km)</span>
                <span className="font-semibold">{formatRupees(bill.deliveryFee)}</span>
              </div>
              <div className="flex justify-between text-[#1BA672]">
                <span className="font-bold">PocketPass Coupon ({bill.couponCode})</span>
                <span className="font-extrabold">−{formatRupees(bill.couponDiscount)}</span>
              </div>
              <div className="mt-2 flex justify-between border-t border-black/[0.08] pt-3 text-[15px] font-extrabold text-[#1B1C24]">
                <span>TO PAY</span>
                <span>{formatRupees(bill.finalTotal)}</span>
              </div>
            </div>
          </div>

          {/* Budget Pacer Impact Preview */}
          <div className="rounded-2xl border border-[#FF5200]/20 bg-[#FDF5EE] p-4">
            <div className="flex items-center gap-2 text-[12px] font-extrabold text-[#FF5200]">
              <Wallet className="h-4 w-4" />
              Live Budget Pacer Preview
            </div>
            <div className="mt-2 flex items-center justify-between text-[12.5px] tabular-nums">
              <span className="text-[#3D4152]">
                {formatRupees(budgetRemaining)} →{' '}
                <strong className="text-[#1B1C24]">{formatRupees(projectedBudget)} left</strong>
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#1BA672]">
                {formatRupees(projectedSafeSpend)}/day
              </span>
            </div>
          </div>
        </div>

        {/* Sticky Confirm CTA */}
        <div className="border-t border-black/[0.06] bg-white p-5">
          <button
            type="button"
            onClick={() => placeFinderOrder(checkoutMeal, quantity)}
            className="flex w-full items-center justify-between rounded-2xl bg-[#FF5200] px-5 py-3.5 text-white shadow-lg shadow-[#FF5200]/25 transition hover:bg-[#E54900] active:scale-[0.99]"
          >
            <div className="text-left tabular-nums">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/85">
                All-In Total
              </p>
              <p className="text-[18px] font-extrabold leading-tight">
                {formatRupees(bill.finalTotal)}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-[14px] font-extrabold">
              Confirm &amp; Pay
              <ShieldCheck className="h-4.5 w-4.5" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
