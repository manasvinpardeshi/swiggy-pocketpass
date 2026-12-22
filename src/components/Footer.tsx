import React from 'react';
import { SwiggyLogo } from './SwiggyLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-14 border-t border-black/[0.06] bg-[#F0F0F5] pb-24 pt-10 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <SwiggyLogo variant="orange" size="md" />
              <span className="text-[20px] font-extrabold tracking-tight text-[#FF5200]">
                Swiggy
              </span>
            </div>
            <p className="mt-2.5 text-[12px] font-medium leading-relaxed text-[#686B78]">
              PocketPass Campus Prototype
              <br />
              Built for Pune Hostels · Snapshot Mode
            </p>
          </div>

          <div>
            <h3 className="text-[13px] font-extrabold text-[#1B1C24]">PocketPass</h3>
            <ul className="mt-3 space-y-2 text-[13px] font-medium text-[#686B78]">
              <li>Broke-Week Finder</li>
              <li>Mess-Skip Wallet</li>
              <li>Hostel Gate Batching</li>
              <li>Closing-Hour Rescue</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-extrabold text-[#1B1C24]">Partners</h3>
            <ul className="mt-3 space-y-2 text-[13px] font-medium text-[#686B78]">
              <li>Batch Prep Kitchens</li>
              <li>Campus Delivery Fleet</li>
              <li>Hostel Welfare Boards</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-extrabold text-[#1B1C24]">Pilot Campuses</h3>
            <ul className="mt-3 space-y-2 text-[13px] font-medium text-[#686B78]">
              <li>Shivaji Nagar, Pune</li>
              <li>FC Road Wing</li>
              <li>Karve Road Annex</li>
              <li>Model Colony</li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-extrabold text-[#1B1C24]">Architecture</h3>
            <ul className="mt-3 space-y-2 text-[13px] font-medium text-[#686B78]">
              <li>Swiggy MCP Ready</li>
              <li>Local Snapshot Fallback</li>
              <li>No Login Required</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
