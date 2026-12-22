export type AppTab = 'finder' | 'wallet' | 'rescue';

export type DietType = 'veg' | 'non-veg' | 'egg';

export type MoodTag =
  | 'All'
  | 'Veg Only'
  | 'High Protein'
  | 'Exam-Night Light'
  | 'Spicy & Comfort'
  | 'Quick <20 min';

export interface BillBreakdown {
  basePrice: number;
  gstAndPackaging: number;
  deliveryFee: number;
  couponCode: string;
  couponDiscount: number;
  regularTotal: number;
  finalTotal: number;
}

export interface MealItem {
  id: string;
  name: string;
  shortCategory: string;
  restaurant: string;
  area: string;
  distanceKm: number;
  rating: number;
  ratingCount: string;
  etaMins: number;
  diet: DietType;
  proteinGrams: number;
  calories: number;
  tags: Exclude<MoodTag, 'All' | 'Veg Only'>[];
  description: string;
  image: string;
  gradientFrom: string;
  gradientTo: string;
  isDinnerPick?: boolean;
  bill: BillBreakdown;
}

export interface CreditMatchCombo {
  id: string;
  name: string;
  restaurant: string;
  area: string;
  diet: DietType;
  rating: number;
  proteinGrams: number;
  prepTag: string;
  image: string;
  gradientFrom: string;
  gradientTo: string;
  batchSlot: string;
  neighborsJoined: number;
  regularPrice: number;
}

export interface MessMealSlot {
  id: string;
  day: string;
  shortDay: string;
  mealType: 'Lunch' | 'Dinner';
  menuItem: string;
  sides: string;
  defaultFlagged: boolean;
  skipReason?: string;
  matches: CreditMatchCombo[];
}

export interface LockedBatch {
  slotId: string;
  day: string;
  mealType: 'Lunch' | 'Dinner';
  comboId: string;
  comboName: string;
  restaurant: string;
  batchSlot: string;
  neighborsJoined: number;
  confirmedAt: string;
}

export interface RescueDeal {
  id: string;
  cafeName: string;
  area: string;
  distanceKm: number;
  rating: number;
  boxTitle: string;
  contents: string;
  pickupWindow: string;
  initialMinutesLeft: number;
  originalPrice: number;
  rescuePrice: number;
  discountPct: number;
  totalBoxes: number;
  boxesLeft: number;
  weightKg: number;
  diet: DietType;
  image: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface OrderRecord {
  id: string;
  source: 'finder' | 'rescue';
  title: string;
  restaurant: string;
  paidAmount: number;
  savedAmount: number;
  couponCode?: string;
  timestamp: string;
}

export interface HostelOption {
  id: string;
  name: string;
  campus: string;
  gateLabel: string;
  neighborsActive: number;
}

export interface McpResult<T> {
  data: T;
  source: 'snapshot' | 'live';
  latencyMs: number;
  note: string;
}
