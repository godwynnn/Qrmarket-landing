"use client";

import React from "react";

export default function Storefront2D() {
  return (
    <div className="qr-storefront-card relative w-full max-w-[580px] aspect-[5/4] bg-gradient-to-b from-[#e8ece4] to-[#d5ddd0] rounded-2xl overflow-hidden border border-[#2f3e46]/12 shadow-[0_24px_80px_rgba(47,62,70,0.25)] group/store">

      {/* 1. Stone/Masonry Wall Background (SVG Pattern) — warm sage-grey tones */}
      <svg width="100%" height="100%" className="absolute inset-0 -z-20">
        <defs>
          <pattern id="bricks2d" width="64" height="32" patternUnits="userSpaceOnUse">
            {/* Mortar Base — warm cream */}
            <rect width="64" height="32" fill="#c8c2b4" />

            {/* Row 1 */}
            <rect x="1" y="1" width="62" height="14" fill="#a8b09e" rx="1.5" />
            <rect x="1" y="1" width="62" height="14" fill="url(#brickShade1)" rx="1.5" />

            {/* Row 2: offset */}
            <rect x="-31" y="17" width="62" height="14" fill="#97a38d" rx="1.5" />
            <rect x="33" y="17" width="62" height="14" fill="#b0b8a6" rx="1.5" />

            {/* Texture variance */}
            <rect x="12" y="1" width="14" height="14" fill="black" opacity="0.04" />
            <rect x="42" y="17" width="16" height="14" fill="white" opacity="0.03" />
          </pattern>
          <linearGradient id="brickShade1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.06" />
            <stop offset="100%" stopColor="black" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#bricks2d)" />
        {/* Subtle vignette overlay */}
        <rect width="100%" height="100%" fill="url(#storeVignette)" />
        <defs>
          <radialGradient id="storeVignette" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(47,62,70,0.12)" />
          </radialGradient>
        </defs>
      </svg>

      {/* 2. Top Storefront Sign Frame & Board — dark charcoal */}
      <div className="absolute top-[6%] left-[8%] right-[8%] h-[14%] z-20 flex flex-col justify-center">
        {/* Outer masonry lintel */}
        <div className="w-full h-full bg-gradient-to-b from-[#3a4a40] to-[#2f3e46] rounded-lg border-b-4 border-black/25 p-1 flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.3)] relative overflow-hidden">
          {/* Subtle grain */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_50%,rgba(0,0,0,0)_100%)] pointer-events-none" />

          {/* Glossy Charcoal Sign Board */}
          <div className="w-[96%] h-[82%] bg-gradient-to-b from-[#1a1a1a] to-[#0e0e0e] rounded border border-[#84a98c]/25 relative flex items-center justify-center overflow-hidden">
            {/* Inner border */}
            <div className="absolute inset-2 border border-[#84a98c]/15 rounded flex items-center justify-center">
              {/* Brand Text */}
              <span className="text-[#cad2c5] font-bold tracking-[0.3em] text-lg md:text-xl font-display uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                Products
              </span>
            </div>

            {/* Glossy Reflection */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/4 to-white/12 pointer-events-none" />
            <div
              className="absolute -top-1/2 -left-1/4 w-[150%] h-[100%] bg-white/8 transform rotate-12 pointer-events-none"
              style={{ clipPath: "polygon(0 0, 100% 0, 60% 100%, 0% 100%)" }}
            />
          </div>
        </div>
      </div>

      {/* 3. Main Window Display Area — warm interior */}
      <div className="absolute top-[23%] bottom-[4%] left-[6%] right-[6%] z-10 bg-[#2a3b36] rounded-t-sm border-[6px] border-[#3a4a40] shadow-[0_12px_32px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col justify-between">

        {/* Store Interior */}
        <div className="relative w-full h-full flex flex-col justify-between bg-gradient-to-b from-[#dce4d8] to-[#eef2ea] overflow-hidden">

          {/* Ceiling Lights & Spotlights */}
          <div className="absolute top-0 left-0 right-0 h-[40%] flex justify-around pointer-events-none z-10">
            <div className="w-[10%] h-[18px] bg-[#f0f5ec]/80 rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[10px] -left-8 w-[85px] h-[200px] bg-gradient-to-b from-[#cad2c5]/35 to-transparent transform origin-top skew-x-12 blur-[10px]" />
            </div>
            <div className="w-[10%] h-[18px] bg-[#f0f5ec]/80 rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[10px] -left-4 w-[65px] h-[200px] bg-gradient-to-b from-[#cad2c5]/40 to-transparent blur-[8px]" />
            </div>
            <div className="w-[10%] h-[18px] bg-[#f0f5ec]/80 rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[10px] -left-4 w-[65px] h-[200px] bg-gradient-to-b from-[#cad2c5]/40 to-transparent blur-[8px]" />
            </div>
            <div className="w-[10%] h-[18px] bg-[#f0f5ec]/80 rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[10px] -left-0 w-[85px] h-[200px] bg-gradient-to-b from-[#cad2c5]/35 to-transparent transform origin-top -skew-x-12 blur-[10px]" />
            </div>
          </div>

          {/* Perspective Plank Floor */}
          <div className="absolute bottom-0 left-0 right-0 h-[35%] -z-10">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <rect width="100%" height="100%" fill="#c4ccbd" />

              {/* Plank lines */}
              <line x1="0" y1="100" x2="25" y2="0" stroke="#a8b09e" strokeWidth="0.8" />
              <line x1="16.6" y1="100" x2="33.3" y2="0" stroke="#a8b09e" strokeWidth="0.8" />
              <line x1="33.3" y1="100" x2="41.6" y2="0" stroke="#a8b09e" strokeWidth="0.8" />
              <line x1="50" y1="100" x2="50" y2="0" stroke="#a8b09e" strokeWidth="0.8" />
              <line x1="66.6" y1="100" x2="58.3" y2="0" stroke="#a8b09e" strokeWidth="0.8" />
              <line x1="83.3" y1="100" x2="66.6" y2="0" stroke="#a8b09e" strokeWidth="0.8" />
              <line x1="100" y1="100" x2="75" y2="0" stroke="#a8b09e" strokeWidth="0.8" />

              {/* Stagger lines */}
              <line x1="5" y1="20" x2="25" y2="20" stroke="#98a490" strokeWidth="0.5" />
              <line x1="38" y1="40" x2="62" y2="40" stroke="#98a490" strokeWidth="0.5" />
              <line x1="15" y1="70" x2="45" y2="70" stroke="#98a490" strokeWidth="0.5" />
              <line x1="55" y1="75" x2="85" y2="75" stroke="#98a490" strokeWidth="0.5" />
            </svg>
          </div>

          {/* Cantilever Shelves — sage-tinted */}
          <div className="absolute inset-0 pointer-events-none z-10">
            {/* Left Shelves */}
            <svg className="absolute left-0 top-[26%] w-[30%] h-[55%]">
              <path d="M 0,25 L 50,45 L 85,45 L 35,25 Z" fill="#eef2ea" stroke="#b0b8a6" strokeWidth="0.5" />
              <path d="M 0,25 L 50,45 L 50,51 L 0,31 Z" fill="#d5ddd0" />
              <path d="M 50,45 L 85,45 L 85,51 L 50,51 Z" fill="#cad2c5" />
              <path d="M 0,33 L 50,53 L 85,53 L 35,33 Z" fill="rgba(0,0,0,0.05)" />

              <path d="M 0,85 L 60,110 L 98,110 L 38,85 Z" fill="#eef2ea" stroke="#b0b8a6" strokeWidth="0.5" />
              <path d="M 0,85 L 60,110 L 60,117 L 0,92 Z" fill="#d5ddd0" />
              <path d="M 60,110 L 98,110 L 98,117 L 60,117 Z" fill="#cad2c5" />
              <path d="M 0,95 L 60,120 L 98,120 L 38,95 Z" fill="rgba(0,0,0,0.05)" />
            </svg>

            {/* Right Shelves */}
            <svg className="absolute right-0 top-[26%] w-[30%] h-[55%]">
              <path d="M 120,25 L 70,45 L 35,45 L 85,25 Z" fill="#eef2ea" stroke="#b0b8a6" strokeWidth="0.5" />
              <path d="M 120,25 L 70,45 L 70,51 L 120,31 Z" fill="#d5ddd0" />
              <path d="M 70,45 L 35,45 L 35,51 L 70,51 Z" fill="#cad2c5" />
              <path d="M 120,33 L 70,53 L 35,53 L 85,33 Z" fill="rgba(0,0,0,0.05)" />

              <path d="M 120,85 L 60,110 L 22,110 L 82,85 Z" fill="#eef2ea" stroke="#b0b8a6" strokeWidth="0.5" />
              <path d="M 120,85 L 60,110 L 60,117 L 120,92 Z" fill="#d5ddd0" />
              <path d="M 60,110 L 22,110 L 22,117 L 60,117 Z" fill="#cad2c5" />
              <path d="M 120,95 L 60,120 L 22,120 L 82,95 Z" fill="rgba(0,0,0,0.05)" />
            </svg>
          </div>

          {/* Centered "Products" text visible through the glass doors */}
          <div className="qr-store-label absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <span className="text-[#2f3e46]/40 font-display font-bold text-3xl md:text-5xl uppercase tracking-[0.25em] drop-shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              Products
            </span>
          </div>

          {/* Awning / Canopy decoration at window top */}
          <div className="absolute top-0 left-0 right-0 h-[6%] bg-gradient-to-b from-[#3a4a40] to-[#3a4a40]/60 z-30 pointer-events-none" />

          {/* 4. Sliding Glass Doors Wrapper */}
          <div className="absolute inset-0 z-30 pointer-events-none flex">
            {/* Left Glass Door */}
            <div className="qr-door-left w-1/2 h-full border-r border-[#cad2c5]/30 bg-[#cad2c5]/8 relative pointer-events-auto">
              {/* Door Glass Glare */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/4 to-[#cad2c5]/12" />
              {/* Vertical center split line */}
              <div className="absolute right-0 top-0 bottom-0 w-[1px] bg-[#84a98c]/20" />

              {/* Left Door Handle */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2.5 h-32 bg-gradient-to-r from-[#84a98c]/60 to-[#52796f]/80 border border-[#52796f]/40 rounded-full shadow-lg flex items-center justify-center">
                <div className="w-[2px] h-28 bg-white/30 rounded-full" />
              </div>
            </div>

            {/* Right Glass Door */}
            <div className="qr-door-right w-1/2 h-full border-l border-[#cad2c5]/30 bg-[#cad2c5]/8 relative pointer-events-auto">
              {/* Door Glass Glare */}
              <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/4 to-[#cad2c5]/12" />
              {/* Vertical center split line */}
              <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#84a98c]/20" />

              {/* Right Door Handle */}
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-32 bg-gradient-to-r from-[#52796f]/80 to-[#84a98c]/60 border border-[#52796f]/40 rounded-full shadow-lg flex items-center justify-center">
                <div className="w-[2px] h-28 bg-white/30 rounded-full" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 5. HUD Badge */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#2f3e46] text-[#cad2c5]/90 text-[9px] font-bold tracking-widest uppercase py-1.5 px-5 rounded-full border border-[#84a98c]/20 shadow-lg backdrop-blur-sm pointer-events-none">
        Scroll to Enter Storefront
      </div>
    </div>
  );
}
