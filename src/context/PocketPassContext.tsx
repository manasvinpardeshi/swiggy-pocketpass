import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CREDIT_FLAT_PRICE,
  DAYS_LEFT,
  HOSTEL_OPTIONS,
  INITIAL_BUDGET,
  INITIAL_CREDITS_REMAINING,
  INITIAL_CREDITS_TOTAL,
  INITIAL_FOOD_SAVED_KG,
  INITIAL_MESS_MENU,
  INITIAL_RESCUE_DEALS,
  MOCK_CAMPUS_MEALS,
  STUDENT_PROFILE,
  TOP_UP_PACK_CREDITS,
  TOP_UP_PACK_PRICE,
} from '../data/mockSwiggyData';
import { fetchCampusMeals, fetchRescueDeals, parseMessMenu } from '../lib/swiggyMcp';
import {
  AppTab,
  CreditMatchCombo,
  HostelOption,
  LockedBatch,
  MealItem,
  MessMealSlot,
  OrderRecord,
  RescueDeal,
} from '../types/pocketpass';

export interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  tone: 'success' | 'orange' | 'info';
}

interface PocketPassContextValue {
  // Navigation & View
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  isOpsView: boolean;
  setIsOpsView: (val: boolean) => void;

  // Student & Hostel
  selectedHostel: HostelOption;
  setSelectedHostel: (hostel: HostelOption) => void;
  hostels: HostelOption[];

  // MCP Status
  dataSource: 'snapshot' | 'live';
  mcpNote: string;
  mcpLatencyMs: number;

  // Budget Pacer
  budgetRemaining: number;
  daysLeft: number;
  dailySafeSpend: number;
  budgetPulseKey: number;

  // Finder Meals & Cart Drawer
  meals: MealItem[];
  checkoutMeal: MealItem | null;
  openCheckout: (meal: MealItem) => void;
  closeCheckout: () => void;
  placeFinderOrder: (meal: MealItem, quantity: number) => void;

  // Mess-Skip Credit Wallet
  creditsRemaining: number;
  creditsTotal: number;
  totalTopUpSpent: number;
  topUpCredits: () => void;
  messMenu: MessMealSlot[];
  flaggedSlotIds: string[];
  toggleSkipSlot: (slotId: string) => void;
  isScanningMenu: boolean;
  hasScannedMenu: boolean;
  simulateMenuUpload: () => void;
  lockedBatches: Record<string, LockedBatch>;
  lockHostelBatch: (slot: MessMealSlot, combo: CreditMatchCombo) => boolean;

  // Rescue Deals
  rescueDeals: RescueDeal[];
  secondsElapsed: number;
  foodSavedKg: number;
  claimedRescueIds: Record<string, number>;
  claimRescueDeal: (deal: RescueDeal) => boolean;

  // Orders & Aggregate Metrics for Ops View
  orderHistory: OrderRecord[];
  totalStudentSavings: number;

  // Utilities
  resetDemo: () => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
}

const PocketPassContext = createContext<PocketPassContextValue | null>(null);

export const PocketPassProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<AppTab>('finder');
  const [isOpsView, setIsOpsView] = useState(false);
  const [selectedHostel, setSelectedHostel] = useState<HostelOption>(HOSTEL_OPTIONS[0]);

  const [dataSource, setDataSource] = useState<'snapshot' | 'live'>('snapshot');
  const [mcpNote, setMcpNote] = useState(
    'Using verified Pune campus snapshot (live Swiggy MCP fallback ready).'
  );
  const [mcpLatencyMs, setMcpLatencyMs] = useState(14);

  const [budgetRemaining, setBudgetRemaining] = useState(INITIAL_BUDGET);
  const [budgetPulseKey, setBudgetPulseKey] = useState(0);

  const [meals, setMeals] = useState<MealItem[]>(MOCK_CAMPUS_MEALS);
  const [checkoutMeal, setCheckoutMeal] = useState<MealItem | null>(null);

  const [creditsRemaining, setCreditsRemaining] = useState(INITIAL_CREDITS_REMAINING);
  const [creditsTotal, setCreditsTotal] = useState(INITIAL_CREDITS_TOTAL);
  const [totalTopUpSpent, setTotalTopUpSpent] = useState(STUDENT_PROFILE.monthlyFloatPerStudent);

  const [messMenu, setMessMenu] = useState<MessMealSlot[]>(INITIAL_MESS_MENU);
  const [flaggedSlotIds, setFlaggedSlotIds] = useState<string[]>(() =>
    INITIAL_MESS_MENU.filter((s) => s.defaultFlagged).map((s) => s.id)
  );
  const [isScanningMenu, setIsScanningMenu] = useState(false);
  const [hasScannedMenu, setHasScannedMenu] = useState(false);
  const [lockedBatches, setLockedBatches] = useState<Record<string, LockedBatch>>({});

  const [rescueDeals, setRescueDeals] = useState<RescueDeal[]>(INITIAL_RESCUE_DEALS);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [foodSavedKg, setFoodSavedKg] = useState(INITIAL_FOOD_SAVED_KG);
  const [claimedRescueIds, setClaimedRescueIds] = useState<Record<string, number>>({});

  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Load initial data via MCP wrapper (auto fallback to local snapshot)
  useEffect(() => {
    let active = true;
    Promise.all([fetchCampusMeals(), fetchRescueDeals(), parseMessMenu()]).then(
      ([mealsRes, rescueRes, menuRes]) => {
        if (!active) return;
        setMeals(mealsRes.data);
        setRescueDeals(rescueRes.data);
        setMessMenu(menuRes.data);
        setDataSource(mealsRes.source);
        setMcpNote(mealsRes.note);
        setMcpLatencyMs(mealsRes.latencyMs);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  // Live 1-second timer for Rescue Deal countdown pills
  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const dailySafeSpend = Math.max(0, Math.round(budgetRemaining / DAYS_LEFT));

  const totalStudentSavings = useMemo(() => {
    const orderSavings = orderHistory.reduce((acc, o) => acc + o.savedAmount, 0);
    const batchSavings = Object.keys(lockedBatches).length * 52;
    return 248 + orderSavings + batchSavings; // ₹248 prior savings this month
  }, [orderHistory, lockedBatches]);

  const openCheckout = (meal: MealItem) => setCheckoutMeal(meal);
  const closeCheckout = () => setCheckoutMeal(null);

  const placeFinderOrder = (meal: MealItem, quantity: number) => {
    const basePrice = meal.bill.basePrice * quantity;
    const gstAndPackaging = meal.bill.gstAndPackaging * quantity;
    const deliveryFee = meal.bill.deliveryFee;
    const regularTotal = basePrice + gstAndPackaging + deliveryFee;
    const couponDiscount =
      quantity === 1
        ? meal.bill.couponDiscount
        : Math.min(Math.round(meal.bill.couponDiscount * 1.25), Math.round(regularTotal * 0.35));
    const finalTotal = regularTotal - couponDiscount;

    setBudgetRemaining((prev) => Math.max(0, prev - finalTotal));
    setBudgetPulseKey((k) => k + 1);
    setOrderHistory((prev) => [
      {
        id: `ORD-${Date.now().toString().slice(-5)}`,
        source: 'finder',
        title: quantity > 1 ? `${meal.name} × ${quantity}` : meal.name,
        restaurant: meal.restaurant,
        paidAmount: finalTotal,
        savedAmount: couponDiscount,
        couponCode: meal.bill.couponCode,
        timestamp: new Date().toLocaleTimeString('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
    setCheckoutMeal(null);
    pushToast({
      title: `Order confirmed · ₹${finalTotal}`,
      subtitle: `${meal.name} from ${meal.restaurant} · Saved ₹${couponDiscount}`,
      tone: 'success',
    });
  };

  const topUpCredits = () => {
    setCreditsRemaining((prev) => prev + TOP_UP_PACK_CREDITS);
    setCreditsTotal((prev) => prev + TOP_UP_PACK_CREDITS);
    setTotalTopUpSpent((prev) => prev + TOP_UP_PACK_PRICE);
    pushToast({
      title: `+${TOP_UP_PACK_CREDITS} Credits added (₹${TOP_UP_PACK_PRICE})`,
      subtitle: `Upfront wallet float updated · Flat ₹${CREDIT_FLAT_PRICE}/meal`,
      tone: 'orange',
    });
  };

  const toggleSkipSlot = (slotId: string) => {
    if (lockedBatches[slotId]) {
      pushToast({
        title: 'Batch already locked',
        subtitle: 'This hostel gate delivery is confirmed for this slot.',
        tone: 'info',
      });
      return;
    }
    setFlaggedSlotIds((prev) => {
      const exists = prev.includes(slotId);
      if (exists) {
        return prev.filter((id) => id !== slotId);
      }
      return [...prev, slotId];
    });
  };

  const simulateMenuUpload = () => {
    if (isScanningMenu) return;
    setIsScanningMenu(true);
    window.setTimeout(() => {
      setIsScanningMenu(false);
      setHasScannedMenu(true);
      setFlaggedSlotIds((prev) => {
        const defaults = INITIAL_MESS_MENU.filter((s) => s.defaultFlagged).map((s) => s.id);
        return Array.from(new Set([...prev, ...defaults]));
      });
      pushToast({
        title: 'Mess menu PDF scanned',
        subtitle: '14 meals parsed · 3 low-rated days flagged & auto-matched',
        tone: 'success',
      });
    }, 1500);
  };

  const lockHostelBatch = (slot: MessMealSlot, combo: CreditMatchCombo): boolean => {
    if (lockedBatches[slot.id]) return false;
    if (creditsRemaining <= 0) {
      pushToast({
        title: 'No credits remaining',
        subtitle: `Top up ${TOP_UP_PACK_CREDITS} credits (₹${TOP_UP_PACK_PRICE}) to lock this batch.`,
        tone: 'orange',
      });
      return false;
    }

    const joinedCount = Math.max(combo.neighborsJoined, selectedHostel.neighborsActive);
    setCreditsRemaining((prev) => prev - 1);
    setLockedBatches((prev) => ({
      ...prev,
      [slot.id]: {
        slotId: slot.id,
        day: slot.day,
        mealType: slot.mealType,
        comboId: combo.id,
        comboName: combo.name,
        restaurant: combo.restaurant,
        batchSlot: combo.batchSlot,
        neighborsJoined: joinedCount,
        confirmedAt: new Date().toLocaleTimeString('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      },
    }));
    pushToast({
      title: `Batch locked · ${slot.shortDay} ${combo.batchSlot}`,
      subtitle: `${combo.name} · 1 credit used · Joining ${joinedCount} neighbors`,
      tone: 'success',
    });
    return true;
  };

  const claimRescueDeal = (deal: RescueDeal): boolean => {
    if (deal.boxesLeft <= 0) return false;

    setRescueDeals((prev) =>
      prev.map((d) => (d.id === deal.id ? { ...d, boxesLeft: d.boxesLeft - 1 } : d))
    );
    setClaimedRescueIds((prev) => ({
      ...prev,
      [deal.id]: (prev[deal.id] || 0) + 1,
    }));
    setBudgetRemaining((prev) => Math.max(0, prev - deal.rescuePrice));
    setBudgetPulseKey((k) => k + 1);
    setFoodSavedKg((prev) => Math.round((prev + deal.weightKg) * 100) / 100);
    setOrderHistory((prev) => [
      {
        id: `RSC-${Date.now().toString().slice(-5)}`,
        source: 'rescue',
        title: deal.boxTitle,
        restaurant: deal.cafeName,
        paidAmount: deal.rescuePrice,
        savedAmount: deal.originalPrice - deal.rescuePrice,
        timestamp: new Date().toLocaleTimeString('en-IN', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
    pushToast({
      title: `Rescue box claimed · ₹${deal.rescuePrice}`,
      subtitle: `${deal.cafeName} · +${deal.weightKg.toFixed(1)} kg food rescued!`,
      tone: 'success',
    });
    return true;
  };

  const resetDemo = () => {
    setBudgetRemaining(INITIAL_BUDGET);
    setBudgetPulseKey((k) => k + 1);
    setCreditsRemaining(INITIAL_CREDITS_REMAINING);
    setCreditsTotal(INITIAL_CREDITS_TOTAL);
    setTotalTopUpSpent(STUDENT_PROFILE.monthlyFloatPerStudent);
    setFlaggedSlotIds(INITIAL_MESS_MENU.filter((s) => s.defaultFlagged).map((s) => s.id));
    setHasScannedMenu(false);
    setIsScanningMenu(false);
    setLockedBatches({});
    setRescueDeals(INITIAL_RESCUE_DEALS);
    setFoodSavedKg(INITIAL_FOOD_SAVED_KG);
    setClaimedRescueIds({});
    setOrderHistory([]);
    setSecondsElapsed(0);
    setCheckoutMeal(null);
    pushToast({
      title: 'Demo reset to fresh state',
      subtitle: '₹1,200 budget · 6/8 credits · 1.2 kg saved · batches cleared',
      tone: 'info',
    });
  };

  const value: PocketPassContextValue = {
    activeTab,
    setActiveTab,
    isOpsView,
    setIsOpsView,
    selectedHostel,
    setSelectedHostel,
    hostels: HOSTEL_OPTIONS,
    dataSource,
    mcpNote,
    mcpLatencyMs,
    budgetRemaining,
    daysLeft: DAYS_LEFT,
    dailySafeSpend,
    budgetPulseKey,
    meals,
    checkoutMeal,
    openCheckout,
    closeCheckout,
    placeFinderOrder,
    creditsRemaining,
    creditsTotal,
    totalTopUpSpent,
    topUpCredits,
    messMenu,
    flaggedSlotIds,
    toggleSkipSlot,
    isScanningMenu,
    hasScannedMenu,
    simulateMenuUpload,
    lockedBatches,
    lockHostelBatch,
    rescueDeals,
    secondsElapsed,
    foodSavedKg,
    claimedRescueIds,
    claimRescueDeal,
    orderHistory,
    totalStudentSavings,
    resetDemo,
    toasts,
    dismissToast,
  };

  return <PocketPassContext.Provider value={value}>{children}</PocketPassContext.Provider>;
};

export function usePocketPass() {
  const ctx = useContext(PocketPassContext);
  if (!ctx) throw new Error('usePocketPass must be used within PocketPassProvider');
  return ctx;
}
