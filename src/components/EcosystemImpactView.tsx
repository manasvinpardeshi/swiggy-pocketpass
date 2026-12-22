import React, { useMemo } from 'react';
import {
  Bike,
  CheckCircle2,
  ChefHat,
  Clock,
  Leaf,
  IndianRupee,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react';
import { BASELINE_OPS_PREP_ROWS } from '../data/mockSwiggyData';
import { usePocketPass } from '../context/PocketPassContext';
import { formatRupees } from '../lib/swiggyMcp';

export const EcosystemImpactView: React.FC = () => {
  const {
    lockedBatches,
    orderHistory,
    totalTopUpSpent,
    foodSavedKg,
    selectedHostel,
    creditsRemaining,
    creditsTotal,
  } = usePocketPass();

  const lockedList = Object.values(lockedBatches);
  const liveFinderOrders = orderHistory.filter((o) => o.source === 'finder').length;
  const liveRescueOrders = orderHistory.filter((o) => o.source === 'rescue').length;

  // Merge student's live locked hostel batches into Partner Kitchen Prep Table
  const prepRows = useMemo(() => {
    const rows = BASELINE_OPS_PREP_ROWS.map((r) => ({ ...r, isLiveAdded: false }));

    lockedList.forEach((batch) => {
      const existing = rows.find(
        (r) =>
          r.restaurant.toLowerCase() === batch.restaurant.toLowerCase() ||
          r.comboName.toLowerCase().includes(batch.comboName.toLowerCase().split(' ')[0])
      );
      if (existing) {
        existing.confirmedCount += 1;
        existing.isLiveAdded = true;
      } else {
        rows.unshift({
          id: `live-${batch.slotId}`,
          comboName: batch.comboName,
          restaurant: batch.restaurant,
          slot: `${batch.day.slice(0, 3)} · ${batch.batchSlot}`,
          confirmedCount: batch.neighborsJoined + 1,
          status: 'Live student batch joined',
          savingsPerOrder: 25,
          isLiveAdded: true,
        });
      }
    });

    return rows;
  }, [lockedList]);

  const totalBatchedDrops = 5 + lockedList.length;
  const avgLastMileSavingsPct = 62;
  const campusFloatEstimate = totalTopUpSpent;

  return (
    <div className="animate-fade-up space-y-6">
      {/* Live Session Telemetry Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#686B78]">
              Upfront Cash Float
            </span>
            <IndianRupee className="h-4 w-4 text-[#FF5200]" />
          </div>
          <p className="mt-1.5 text-[26px] font-extrabold text-[#1B1C24] tabular-nums">
            {formatRupees(campusFloatEstimate)}
            <span className="text-[12px] font-bold text-[#686B78]">/mo</span>
          </p>
          <p className="mt-1 text-[11.5px] font-semibold text-[#1BA672] tabular-nums">
            {creditsRemaining}/{creditsTotal} credits unredeemed
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#686B78]">
              Last-Mile Cost Drop
            </span>
            <TrendingDown className="h-4 w-4 text-[#1BA672]" />
          </div>
          <p className="mt-1.5 text-[26px] font-extrabold text-[#1BA672] tabular-nums">
            −{avgLastMileSavingsPct}%
          </p>
          <p className="mt-1 text-[11.5px] font-medium text-[#686B78]">
            ₹38 solo drop → ₹14 batched drop
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#686B78]">
              Session Orders &amp; Batches
            </span>
            <Users className="h-4 w-4 text-[#FF5200]" />
          </div>
          <p className="mt-1.5 text-[26px] font-extrabold text-[#1B1C24] tabular-nums">
            {liveFinderOrders + liveRescueOrders + lockedList.length}
          </p>
          <p className="mt-1 text-[11.5px] font-medium text-[#686B78] tabular-nums">
            {liveFinderOrders} finder · {lockedList.length} batches · {liveRescueOrders} rescue
          </p>
        </div>

        <div className="rounded-2xl border border-black/[0.06] bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#686B78]">
              Food Waste Prevented
            </span>
            <Leaf className="h-4 w-4 text-[#1BA672]" />
          </div>
          <p className="mt-1.5 text-[26px] font-extrabold text-[#1B1C24] tabular-nums">
            {foodSavedKg.toFixed(1)} kg
          </p>
          <p className="mt-1 text-[11.5px] font-semibold text-[#1BA672]">
            Closing-hour campus cafés
          </p>
        </div>
      </div>

      {/* 3 Core Impact Columns */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Column 1: Swiggy Unit Economics */}
        <section className="flex flex-col rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFEDE3] text-[#FF5200]">
              <TrendingUp className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-[16px] font-extrabold text-[#1B1C24]">Swiggy Unit Economics</h2>
              <p className="text-[12px] text-[#686B78]">Regular vs PocketPass Batched Order</p>
            </div>
          </div>

          {/* Side-by-side Comparison Bars */}
          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-[12px] tabular-nums">
                <span className="font-bold text-[#3D4152]">Regular ₹160 Order</span>
                <span className="font-extrabold text-[#686B78]">Margin: +₹4</span>
              </div>
              <div className="flex h-9 w-full overflow-hidden rounded-xl bg-[#F0F0F5] text-[10.5px] font-extrabold text-white">
                <div
                  className="flex items-center justify-center bg-[#3D4152]"
                  style={{ width: '58%' }}
                  title="Food & kitchen cost"
                >
                  Food 58%
                </div>
                <div
                  className="flex items-center justify-center bg-[#EF4444]"
                  style={{ width: '24%' }}
                  title="Last-mile solo delivery cost"
                >
                  Delivery 24%
                </div>
                <div
                  className="flex items-center justify-center bg-[#F59E0B]"
                  style={{ width: '15%' }}
                  title="Coupon burn"
                >
                  Disc 15%
                </div>
                <div className="bg-[#1BA672]" style={{ width: '3%' }} title="Net contribution" />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-[12px] tabular-nums">
                <span className="font-bold text-[#FF5200]">PocketPass Batched Credit</span>
                <span className="font-extrabold text-[#1BA672]">Margin: +₹21</span>
              </div>
              <div className="flex h-9 w-full overflow-hidden rounded-xl bg-[#F0F0F5] text-[10.5px] font-extrabold text-white">
                <div
                  className="flex items-center justify-center bg-[#3D4152]"
                  style={{ width: '61%' }}
                  title="Batch-prepped kitchen cost"
                >
                  Food 61%
                </div>
                <div
                  className="flex items-center justify-center bg-[#FF5200]"
                  style={{ width: '11%' }}
                  title="Batched hostel gate drop"
                >
                  11%
                </div>
                <div
                  className="flex items-center justify-center bg-[#FF9A66]"
                  style={{ width: '11%' }}
                  title="Lower discount burn"
                >
                  11%
                </div>
                <div
                  className="flex items-center justify-center bg-[#1BA672]"
                  style={{ width: '17%' }}
                  title="Healthy net contribution"
                >
                  +₹21
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 rounded-2xl bg-[#FDF5EE] p-4 text-[12.5px]">
            <div className="flex items-center justify-between tabular-nums">
              <span className="font-semibold text-[#3D4152]">Upfront cash float / student</span>
              <span className="font-extrabold text-[#1B1C24]">
                {formatRupees(campusFloatEstimate)}/mo
              </span>
            </div>
            <div className="flex items-center justify-between tabular-nums">
              <span className="font-semibold text-[#3D4152]">Checkout abandonment drop</span>
              <span className="font-extrabold text-[#1BA672]">−38% (all-in pricing)</span>
            </div>
            <div className="flex items-center justify-between tabular-nums">
              <span className="font-semibold text-[#3D4152]">Repeat order velocity</span>
              <span className="font-extrabold text-[#FF5200]">2.4× higher / month</span>
            </div>
          </div>
        </section>

        {/* Column 2: Partner Restaurant Prep View */}
        <section className="flex flex-col rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E8F7F1] text-[#1BA672]">
              <ChefHat className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-[16px] font-extrabold text-[#1B1C24]">
                Partner Restaurant Prep View
              </h2>
              <p className="text-[12px] text-[#686B78]">Live hostel batched demand board</p>
            </div>
          </div>

          <div className="mt-5 flex-1 space-y-3">
            {prepRows.map((row) => (
              <div
                key={row.id}
                className={`rounded-2xl border p-3.5 transition ${
                  row.isLiveAdded
                    ? 'border-[#1BA672]/40 bg-[#E8F7F1]/65 ring-1 ring-[#1BA672]/20'
                    : 'border-black/[0.06] bg-[#F8F8FA]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13.5px] font-extrabold text-[#1B1C24]">
                      {row.confirmedCount} {row.comboName}
                    </p>
                    <p className="text-[11.5px] font-medium text-[#686B78]">
                      {row.restaurant} · {row.slot}
                    </p>
                  </div>
                  {row.isLiveAdded && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1BA672] px-2 py-0.5 text-[9.5px] font-extrabold uppercase text-white">
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      Live +1
                    </span>
                  )}
                </div>
                <div className="mt-2.5 flex items-center justify-between text-[11px] font-bold">
                  <span className="rounded-md bg-white px-2 py-0.5 text-[#147A53] ring-1 ring-[#1BA672]/20">
                    {row.status}
                  </span>
                  <span className="text-[#686B78] tabular-nums">
                    −₹{row.savingsPerOrder} prep cost/unit
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 rounded-xl bg-[#F8F8FA] px-3 py-2 text-[11.5px] font-medium text-[#686B78]">
            Locking a meal in <strong className="text-[#1B1C24]">Tab 2 (Mess-Skip Wallet)</strong>{' '}
            instantly increments this kitchen demand table.
          </p>
        </section>

        {/* Column 3: Delivery Partner View (SVG Route Comparison) */}
        <section className="flex flex-col rounded-3xl border border-black/[0.06] bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1B1C24] text-white">
              <Bike className="h-5 w-5 text-[#FF8A50]" />
            </span>
            <div>
              <h2 className="text-[16px] font-extrabold text-[#1B1C24]">Delivery Partner View</h2>
              <p className="text-[12px] text-[#686B78]">
                {selectedHostel.gateLabel} routing efficiency
              </p>
            </div>
          </div>

          {/* Crisp Inline SVG Mini Route Diagram */}
          <div className="mt-5 space-y-4">
            {/* Old Scattered Flow */}
            <div className="rounded-2xl border border-[#EF4444]/20 bg-[#FEF2F2]/60 p-3.5">
              <div className="flex items-center justify-between text-[11.5px] font-extrabold">
                <span className="text-[#991B1B]">5 separate gate waits</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[#B91C1C] tabular-nums">
                  <Clock className="h-3 w-3" />
                  42 mins
                </span>
              </div>
              <svg viewBox="0 0 280 62" className="mt-2.5 h-14 w-full" aria-hidden="true">
                <path
                  d="M20 31 C65 6, 95 56, 130 31 C165 6, 195 56, 255 31"
                  fill="none"
                  stroke="#EF4444"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <circle cx="20" cy="31" r="7" fill="#1B1C24" />
                <text x="20" y="54" textAnchor="middle" fontSize="8" fill="#686B78" fontWeight="700">
                  Kitchen
                </text>
                {[78, 128, 178, 218, 255].map((cx, i) => (
                  <g key={cx}>
                    <circle cx={cx} cy={i % 2 === 0 ? 18 : 42} r="5.5" fill="#EF4444" />
                    <circle cx={cx} cy={i % 2 === 0 ? 18 : 42} r="2.2" fill="#FFFFFF" />
                  </g>
                ))}
              </svg>
            </div>

            {/* New PocketPass Hostel Batch Flow */}
            <div className="rounded-2xl border border-[#1BA672]/30 bg-[#E8F7F1]/75 p-3.5">
              <div className="flex items-center justify-between text-[11.5px] font-extrabold">
                <span className="text-[#147A53]">1 hostel gate batch drop</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1BA672] px-2 py-0.5 text-white tabular-nums">
                  <Clock className="h-3 w-3" />
                  11 mins
                </span>
              </div>
              <svg viewBox="0 0 280 62" className="mt-2.5 h-14 w-full" aria-hidden="true">
                <line
                  x1="28"
                  y1="31"
                  x2="232"
                  y2="31"
                  stroke="#1BA672"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="31" r="9" fill="#FF5200" />
                <text x="28" y="54" textAnchor="middle" fontSize="8.5" fill="#1B1C24" fontWeight="800">
                  Kitchen Batch
                </text>
                <rect x="218" y="17" width="46" height="28" rx="8" fill="#1BA672" />
                <text
                  x="241"
                  y="34"
                  textAnchor="middle"
                  fontSize="9"
                  fill="#FFFFFF"
                  fontWeight="800"
                >
                  ×{totalBatchedDrops}
                </text>
                <text x="241" y="56" textAnchor="middle" fontSize="8.5" fill="#147A53" fontWeight="800">
                  {selectedHostel.gateLabel.split(' ')[0]} Gate
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-2xl bg-[#F8F8FA] p-3">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#686B78]">
                Time Saved
              </p>
              <p className="mt-1 text-[20px] font-extrabold text-[#1BA672] tabular-nums">31 min</p>
              <p className="text-[10.5px] text-[#686B78]">per batch cycle</p>
            </div>
            <div className="rounded-2xl bg-[#FDF5EE] p-3">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#686B78]">
                Rider Earnings
              </p>
              <p className="mt-1 text-[20px] font-extrabold text-[#FF5200] tabular-nums">+44%/hr</p>
              <p className="text-[10.5px] text-[#686B78]">zero idle gate wait</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
