# Swiggy PocketPass

> A campus food affordability prototype combining a **"Broke-Week" Reverse-Budget Finder**, a **"Mess-Skip" Prepaid Credit Wallet**, **Closing-Hour Rescue Deals**, and a live **Swiggy Ecosystem Impact (Ops) View**.

No login wall, no backend cold-starts — opens straight into a pre-loaded Pune hostel student session (`Aarav · Hostel Block B, Pune`) with reactive budget pacing, coupon math, hostel gate batching, and a one-click **Reset Demo** button.

---

## 1. Problem Statement

Hostel and college students in India love ordering from Swiggy, yet run into **three recurring friction points** — while Swiggy and partner kitchens face poor unit economics on small single-student orders:

| Stakeholder | Core Pain Point |
| --- | --- |
| **Students** | **Checkout sticker shock:** A ₹135 dish silently jumps to ₹182 after GST, packaging, and delivery fees, causing cart abandonment during "broke weeks." |
| **Students** | **Mess-skip waste:** Students already prepay hostel mess fees, yet skip low-rated days (e.g., *Tinda*, *Lauki*, *plain khichdi*) and pay full solo delivery charges elsewhere. |
| **Local Cafés & Climate** | **Closing-hour surplus:** Fresh baked goods and evening prep bowls go unsold between `9:30 PM – 11:00 PM`. |
| **Swiggy & Riders** | **Fragmented last-mile cost:** Low-AOV solo campus orders trigger heavy coupon burn and multiple idle gate waits per hostel trip. |

---

## 2. Solution Overview

**Swiggy PocketPass** re-architects campus ordering around **all-inclusive reverse budgeting**, **prepaid batch credits**, and **surplus rescue**:

1. **Broke-Week Finder (Reverse-Budget AI):** Filter dishes strictly by **final checkout price** (`Base + GST & Packaging + Delivery − Best Coupon`) using a `₹90–₹250` hard ceiling slider, mood/diet chips, expandable bill math, and a slide-over checkout drawer with live Budget Pacer preview.
2. **Mess-Skip Wallet (Prepaid Credits + AI Menu Parser):** Pre-loaded `6 / 8` meal credit wallet (`₹125 flat · ₹0 fees`). Simulate uploading a hostel mess menu PDF, flag disliked meals, review auto-matched 1-credit partner combos, and lock a **Hostel Gate Batch** (`8:30 PM` / `1:15 PM`) with neighbors for ₹0 delivery fee.
3. **Rescue Deals (Closing-Hour Surplus):** 4 Pune partner cafés offering fresh surplus boxes at `40–50% off` with live ticking countdown timers, remaining box counts, and a monthly food-waste savings meter (`kg saved` + CO₂ estimate).
4. **Ecosystem Impact Toggle (Judges' / Ops View):** Live B2B analytics reflecting every student action in the current session across:
   - **Swiggy Unit Economics** (regular `₹160` order vs. PocketPass batched credit margin & upfront cash float)
   - **Partner Restaurant Prep View** (live kitchen batch demand table with `Live +1` indicators)
   - **Delivery Partner View** (inline SVG route comparison: `5 separate gate waits · 42 mins` vs. `1 hostel gate batch drop · 11 mins`)

---

## 3. Tech Stack

- **Build Tool:** Vite `^6.2.0`
- **Framework:** React `^19.0.0` + TypeScript `~5.7.2`
- **Styling:** Tailwind CSS `^4.0.9` (`@tailwindcss/vite`) with custom Swiggy brand tokens & CSS animations
- **Icons:** `lucide-react` `^0.475.0`
- **Typography:** `Plus Jakarta Sans` (Google Fonts) with `tabular-nums` for prices, sliders, timers, and counters
- **State Management:** React Context API (`PocketPassContext`) — single reactive source of truth across student tabs and the Ops View
- **Data Layer:** Typed mock Pune campus dataset + clean async `swiggyMcp.ts` adapter with automatic `try/catch` snapshot fallback

---

## 4. Architecture & Data Pipeline

### Application Pipeline

```mermaid
flowchart LR
    U["Student / Judge (Browser)"] --> UI["React UI (Student Tabs & Ops Toggle)"]
    UI --> CTX["PocketPassContext (Single Reactive Store)"]
    CTX --> MCP["src/lib/swiggyMcp.ts (Async MCP Adapter)"]
    MCP -->|"Optional Live Proxy"| LIVE["Swiggy MCP Endpoint"]
    MCP -->|"Automatic try/catch Fallback"| SNAP["src/data/mockSwiggyData.ts (Pune Snapshot)"]
    CTX --> P1["Top Navbar Budget Pacer Pill"]
    CTX --> P2["Tab 1: Finder & Checkout Drawer"]
    CTX --> P3["Tab 2: Credit Wallet & Gate Batching"]
    CTX --> P4["Tab 3: Rescue Deals & kg Saved"]
    CTX --> P5["Ops View: Economics, Kitchen Prep & Routing"]
```

### Project Structure

```text
pocketpass/
├── index.html                        # Google Fonts (Plus Jakarta Sans) & page metadata
├── public/
│   └── images/                       # 6 local editorial food photos (zero external hotlinks)
│       ├── dal-khichdi.jpg
│       ├── egg-bhurji-pav.jpg
│       ├── masala-dosa-coffee.jpg
│       ├── rajma-chawal.jpg
│       ├── rescue-cafe-box.jpg
│       └── schezwan-fried-rice.jpg
├── src/
│   ├── index.css                     # Swiggy color tokens, custom slider & keyframe animations
│   ├── main.tsx                      # React root entry
│   ├── App.tsx                       # Switches between Student App View & Ecosystem Impact View
│   ├── vite-env.d.ts                 # Vite client type declarations
│   ├── types/
│   │   └── pocketpass.ts             # Shared TS interfaces (meals, bill math, credits, batches, rescue)
│   ├── data/
│   │   └── mockSwiggyData.ts         # 10 Pune meals, coupons, 7-day mess menu, 4 rescue boxes, ops baseline
│   ├── lib/
│   │   └── swiggyMcp.ts              # MCP adapter with try/catch fallback + calculateBillMath()
│   ├── context/
│   │   └── PocketPassContext.tsx     # Reactive state: budget, credits, skips, batches, rescues, resets, toasts
│   └── components/
│       ├── Navbar.tsx                # Logo, hostel selector, Budget Pacer pill, Snapshot pill, Reset Demo, Ops toggle
│       ├── SwiggyLogo.tsx            # Inline SVG location-pin "S" squircle mark
│       ├── VegBadge.tsx              # Veg / Egg / Non-Veg square indicators
│       ├── HeroStrip.tsx             # #FF5200 student hero (switches to #1B1C24 Ops header in impact mode)
│       ├── TabNav.tsx                # Desktop segmented control + mobile fixed bottom bar
│       ├── BrokeWeekFinder.tsx       # Reverse-budget slider, chips, preset, circular cravings strip, grid
│       ├── MealCard.tsx              # Card overlay, star pill, expandable Bill Math, savings bar, Order Now
│       ├── CheckoutDrawer.tsx        # Slide-over checkout drawer with quantity stepper & coupon auto-apply
│       ├── MessSkipWallet.tsx        # Orange credit hero, 8 tokens, Top Up, PDF scan sim, AI combo matches
│       ├── RescueDeals.tsx           # Surplus box cards, live ticking countdown, stock & kg saved meter
│       ├── EcosystemImpactView.tsx   # Unit economics bars, live kitchen prep table, SVG route diagram
│       ├── DishVisual.tsx            # Local food image renderer with stylized gradient-plate fallback
│       ├── ToastContainer.tsx        # Action confirmation toasts
│       └── Footer.tsx                # Swiggy-style #F0F0F5 footer
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 5. Swiggy Visual System

| Token | Hex | Usage |
| --- | --- | --- |
| Primary Orange | `#FF5200` | Hero banner, Prepaid Wallet card, active tabs, CTAs, logo squircle |
| Salt / Soft Tint | `#FFEDE3` / `#FDF5EE` | Coupon badges, active states, Budget Pacer pill, subtle bento cards |
| Pure White | `#FFFFFF` | Cards, sticky navbar, slide-over checkout drawer |
| Canvas / Footer | `#F8F8FA` / `#F0F0F5` | App background and Swiggy-style footer |
| Charcoal Ink | `#1B1C24` / `#3D4152` | High-contrast titles, prices, and secondary metadata |
| Muted Gray | `#686B78` | Captions, timestamps, strikethrough fees |
| Trust / Savings Green | `#1BA672` | Veg marks, rating pills, savings bars, Rescue claim buttons, Snapshot pill |

---

## 6. How to Run Locally

### Prerequisites
- **Node.js** 18+ (verified on Node `v24.22.1`)
- **npm** 9+ (verified on npm `11.19.1`)

### Setup & Commands

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (with hot reload)
npm run dev

# 3. Type-check and build production bundle
npm run build

# 4. Preview the production build locally
npm run preview
```

No `.env` keys or external databases are required out of the box.

---

## 7. Quick Interactive Demo Flow

| Step | Action | Live State Update |
| --- | --- | --- |
| **1. Finder** | Click **`Try: ₹140 Broke-Week Dinner`**, drag slider (`₹90–₹250`), toggle chips, expand **`View Bill Math`**. | Meal list and `Verified Matches` counter filter strictly by final checkout price (`6 of 10` at `₹140`). |
| **2. Checkout** | Click **`Order Now`** on *Rajma Chawal Bowl*, adjust quantity if desired, click **`Confirm & Pay`**. | Auto-applied coupon `POCKET50` (`−₹50`). Budget Pacer drops live (`₹1,200 → ₹1,068 left · ₹134/day`). |
| **3. Mess-Skip** | Open **Mess-Skip Wallet**, run **`Simulate Mess Menu Upload`**, skip any extra meal, click **`Lock for Hostel Gate Batch (8:30 PM)`**. | Scanning animation runs; wallet decrements **`6 → 5`** credits; card confirms `Joining 11 hostel neighbors · ₹0 fee`. |
| **4. Top-Up** | Click **`Top Up 4 Credits (₹499)`**. | Wallet adds `+4` credit tokens and increases upfront cash float in the Ops View. |
| **5. Rescue** | Open **Rescue Deals** and click **`Claim Rescue Box`**. | Live countdown ticks every second; box stock drops, `kg saved` increases, Budget Pacer deducts box price. |
| **6. Ops View** | Toggle **`View Ecosystem Impact`** in the top-right navbar. | Unit economics, kitchen prep demand board (`Live +1` badge), and SVG rider route comparison reflect your live session. |
| **7. Reset** | Click **`Reset Demo`**. | Restores `₹1,200` budget, `6/8` credits, `1.2 kg saved`, default skips, box stock, and clears locked batches/orders. |

---

## 8. Connecting a Live Swiggy MCP Backend

All data fetching routes through `fetchWithMcpFallback()` in [src/lib/swiggyMcp.ts](file:///d:/06%20MANASVI/hackathons/pocketpass/src/lib/swiggyMcp.ts):

- `fetchCampusMeals()` → `get_campus_menu_with_coupons`
- `fetchRescueDeals()` → `get_closing_hour_surplus`
- `parseMessMenu()` → `parse_hostel_mess_schedule`

To switch from **Snapshot Mode** to live data, set `MCP_ENDPOINT` in `src/lib/swiggyMcp.ts` to your proxy URL. If a live request fails or times out, the adapter automatically falls back to the verified Pune snapshot in `src/data/mockSwiggyData.ts`, and the header status pill reflects the active source.

---

## 9. Implementation Notes

- **Zero broken images:** 6 featured dishes/boxes use local food photography saved in `public/images/`; the remaining 6 items use custom radial-gradient circular plate illustrations rendered via `DishVisual.tsx`.
- **Client-side prototype:** All state lives in memory for fast, repeatable hackathon demos — hit **`Reset Demo`** anytime to return to the initial snapshot.
- **Verified checks:** `npm run build` (`tsc -b && vite build`) passes cleanly; all 6 local image paths resolve inside `dist/images/`; and all 10 campus meal bill breakdowns pass exact arithmetic (`Base + GST/Pkg + Delivery − Coupon = Final`).
