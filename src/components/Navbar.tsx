import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  ChevronDown,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { usePocketPass } from '../context/PocketPassContext';
import { formatRupees } from '../lib/swiggyMcp';
import { SwiggyLogo } from './SwiggyLogo';

export const Navbar: React.FC = () => {
  const {
    selectedHostel,
    setSelectedHostel,
    hostels,
    budgetRemaining,
    daysLeft,
    dailySafeSpend,
    budgetPulseKey,
    dataSource,
    mcpNote,
    mcpLatencyMs,
    isOpsView,
    setIsOpsView,
    resetDemo,
  } = usePocketPass();

  const [hostelMenuOpen, setHostelMenuOpen] = useState(false);
  const [mcpTooltipOpen, setMcpTooltipOpen] = useState(false);
  const [pulseBudget, setPulseBudget] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const mcpRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (budgetPulseKey === 0) return;
    setPulseBudget(true);
    const t = window.setTimeout(() => setPulseBudget(false), 750);
    return () => window.clearTimeout(t);
  }, [budgetPulseKey]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setHostelMenuOpen(false);
      }
      if (mcpRef.current && !mcpRef.current.contains(e.target as Node)) {
        setMcpTooltipOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const pacerTone =
    dailySafeSpend >= 120
      ? {
          dot: 'bg-[#1BA672]',
          bg: 'bg-[#FDF5EE] border-[#FF5200]/20',
          accent: 'text-[#1BA672]',
        }
      : dailySafeSpend >= 75
      ? {
          dot: 'bg-[#F59E0B]',
          bg: 'bg-[#FFFBEB] border-[#F59E0B]/30',
          accent: 'text-[#B45309]',
        }
      : {
          dot: 'bg-[#EF4444]',
          bg: 'bg-[#FEF2F2] border-[#EF4444]/30',
          accent: 'text-[#B91C1C]',
        };

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Swiggy PocketPass Logo + Campus Location Selector */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setIsOpsView(false)}
            className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5200] focus-visible:ring-offset-2 rounded-xl"
          >
            <SwiggyLogo variant="orange" size="md" />
            <div className="leading-none">
              <div className="flex items-center gap-1.5">
                <span className="text-[16px] font-extrabold tracking-tight text-[#1B1C24] sm:text-[17px]">
                  Swiggy
                </span>
                <span className="rounded-md bg-[#FFEDE3] px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-[#FF5200]">
                  PocketPass
                </span>
              </div>
              <p className="mt-0.5 hidden text-[11px] font-medium text-[#686B78] sm:block">
                Campus Food &amp; Wallet
              </p>
            </div>
          </button>

          <div className="hidden h-7 w-px bg-black/[0.08] md:block" />

          {/* Campus Location Selector */}
          <div className="relative hidden md:block" ref={menuRef}>
            <button
              type="button"
              onClick={() => setHostelMenuOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-xl border border-transparent px-2.5 py-1.5 text-left transition hover:border-black/[0.06] hover:bg-[#FDF5EE]"
            >
              <MapPin className="h-4 w-4 shrink-0 text-[#FF5200]" />
              <div className="min-w-0 leading-tight">
                <div className="flex items-center gap-1">
                  <span className="truncate text-[13px] font-bold text-[#1B1C24]">
                    {selectedHostel.name}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#686B78]" />
                </div>
                <p className="truncate text-[11px] text-[#686B78]">{selectedHostel.campus}</p>
              </div>
            </button>

            {hostelMenuOpen && (
              <div className="animate-fade-up absolute left-0 top-full mt-2 w-72 rounded-2xl border border-black/[0.07] bg-white p-2 shadow-xl shadow-black/10">
                <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#686B78]">
                  Choose Hostel Drop Gate
                </p>
                {hostels.map((h) => {
                  const active = h.id === selectedHostel.id;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => {
                        setSelectedHostel(h);
                        setHostelMenuOpen(false);
                      }}
                      className={`flex w-full items-start justify-between rounded-xl px-3 py-2.5 text-left transition ${
                        active ? 'bg-[#FFEDE3]/70' : 'hover:bg-[#F8F8FA]'
                      }`}
                    >
                      <div>
                        <p className="text-[13px] font-bold text-[#1B1C24]">{h.name}</p>
                        <p className="text-[11px] text-[#686B78]">
                          {h.campus} · {h.gateLabel}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[#E8F7F1] px-2 py-0.5 text-[10px] font-bold text-[#1BA672] tabular-nums">
                        {h.neighborsActive} active
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Center: Reactive Budget Pacer Pill (Desktop) */}
        <div
          className={`hidden items-center gap-2.5 rounded-full border px-4 py-2 transition-all duration-300 lg:flex ${
            pacerTone.bg
          } ${pulseBudget ? 'scale-[1.04] ring-4 ring-[#FF5200]/20' : ''}`}
          aria-live="polite"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm">
            <Wallet className="h-3.5 w-3.5 text-[#FF5200]" />
          </span>
          <div className="flex items-center gap-2 text-[13px] tabular-nums">
            <span className="font-extrabold text-[#1B1C24]">
              {formatRupees(budgetRemaining)} left
            </span>
            <span className="text-[#686B78]">·</span>
            <span className="font-semibold text-[#3D4152]">{daysLeft} days</span>
            <span className="text-[#686B78]">·</span>
            <span className={`inline-flex items-center gap-1.5 font-extrabold ${pacerTone.accent}`}>
              <span className={`h-2 w-2 rounded-full ${pacerTone.dot}`} />
              {formatRupees(dailySafeSpend)}/day safe spend
            </span>
          </div>
        </div>

        {/* Right: Snapshot Mode Pill, Reset Demo, Ecosystem Impact Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Snapshot / MCP Status Pill */}
          <div className="relative hidden sm:block" ref={mcpRef}>
            <button
              type="button"
              onClick={() => setMcpTooltipOpen((prev) => !prev)}
              onMouseEnter={() => setMcpTooltipOpen(true)}
              onMouseLeave={() => setMcpTooltipOpen(false)}
              className="flex items-center gap-1.5 rounded-full border border-[#1BA672]/25 bg-[#E8F7F1] px-2.5 py-1.5 text-[11px] font-bold text-[#147A53] transition hover:bg-[#d8f2e8]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1BA672] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1BA672]" />
              </span>
              {dataSource === 'live' ? 'Live MCP' : 'Snapshot Mode'}
            </button>

            {mcpTooltipOpen && (
              <div className="animate-fade-up absolute right-0 top-full z-50 mt-2 w-72 rounded-2xl border border-black/[0.08] bg-white p-3.5 shadow-xl shadow-black/10">
                <div className="flex items-center gap-2 text-[12px] font-extrabold text-[#1B1C24]">
                  <ShieldCheck className="h-4 w-4 text-[#1BA672]" />
                  Swiggy MCP Adapter Ready
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-[#3D4152]">{mcpNote}</p>
                <div className="mt-2.5 flex items-center justify-between rounded-xl bg-[#F8F8FA] px-2.5 py-1.5 text-[11px] font-semibold text-[#686B78] tabular-nums">
                  <span>Fallback layer: Active</span>
                  <span>{mcpLatencyMs}ms cached</span>
                </div>
              </div>
            )}
          </div>

          {/* Reset Demo Button */}
          <button
            type="button"
            onClick={resetDemo}
            title="Reset Demo (restores ₹1,200 budget, 6/8 credits & clears locked batches)"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-white px-2.5 py-1.5 text-[12px] font-bold text-[#3D4152] transition hover:border-[#FF5200]/30 hover:bg-[#FDF5EE] hover:text-[#FF5200]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Reset Demo</span>
          </button>

          {/* Prominent Toggle Switch: View Ecosystem Impact */}
          <button
            type="button"
            role="switch"
            aria-checked={isOpsView}
            onClick={() => setIsOpsView(!isOpsView)}
            className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[12px] font-extrabold transition-all duration-200 ${
              isOpsView
                ? 'border-[#FF5200] bg-[#FF5200] text-white shadow-md shadow-[#FF5200]/25'
                : 'border-[#1B1C24]/12 bg-[#1B1C24] text-white hover:bg-[#2c2e3b]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              {isOpsView ? (
                <Sparkles className="h-3.5 w-3.5" />
              ) : (
                <BarChart3 className="h-3.5 w-3.5 text-[#FF8A50]" />
              )}
              <span className="hidden sm:inline">View Ecosystem Impact</span>
              <span className="sm:hidden">Ops</span>
            </span>
            <span
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                isOpsView ? 'bg-white/30' : 'bg-white/20'
              }`}
            >
              <span
                className={`inline-block h-3 w-3 rounded-full bg-white shadow transition-transform duration-200 ${
                  isOpsView ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Compact Budget Pacer Bar */}
      <div className="flex items-center justify-between gap-2 border-t border-black/[0.04] bg-[#FDF5EE] px-4 py-2 text-[12px] lg:hidden">
        <div className="flex items-center gap-1.5 text-[#3D4152] truncate">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF5200]" />
          <span className="truncate font-bold">{selectedHostel.name}</span>
        </div>
        <div
          className={`flex shrink-0 items-center gap-1.5 font-extrabold tabular-nums transition-transform ${
            pulseBudget ? 'scale-105' : ''
          }`}
        >
          <span className="text-[#1B1C24]">{formatRupees(budgetRemaining)}</span>
          <span className="text-[#686B78]">·</span>
          <span className={pacerTone.accent}>{formatRupees(dailySafeSpend)}/day</span>
        </div>
      </div>
    </header>
  );
};
