"use client";

import React from "react";

export default function Storefront2D() {
  return (
    <div className="qr-storefront-card relative w-full max-w-[590px] aspect-[4/5] sm:aspect-[1/1] md:aspect-[5/4] bg-gradient-to-b from-[#2b1810] to-[#1a0f0a] rounded-2xl overflow-hidden border-2 border-[#bc6c25]/30 shadow-[0_30px_90px_rgba(0,0,0,0.5)] group/store">

      {/* 1. Rich Artisan Terracotta & Warm Fired-Brick Masonry Facade */}
      <svg width="100%" height="100%" className="absolute inset-0 -z-20">
        <defs>
          {/* Brick Pattern with realistic warm fired terracotta colors */}
          <pattern id="artisanBricks" width="60" height="30" patternUnits="userSpaceOnUse">
            {/* Warm sandy mortar base */}
            <rect width="60" height="30" fill="#8c5835" />

            {/* Row 1 — Brick A */}
            <rect x="1.5" y="1.5" width="57" height="12.5" fill="url(#brickGrad1)" rx="1.5" />
            {/* Row 2 — Staggered Bricks B & C */}
            <rect x="-28.5" y="15.5" width="57" height="12.5" fill="url(#brickGrad2)" rx="1.5" />
            <rect x="31.5" y="15.5" width="57" height="12.5" fill="url(#brickGrad3)" rx="1.5" />

            {/* Subtle artisan surface variations */}
            <rect x="10" y="2" width="16" height="11" fill="black" opacity="0.08" />
            <rect x="38" y="16" width="18" height="11" fill="#dda15e" opacity="0.08" />
          </pattern>

          {/* Terracotta Brick Shading Gradients */}
          <linearGradient id="brickGrad1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c36a28" />
            <stop offset="60%" stopColor="#a85319" />
            <stop offset="100%" stopColor="#873f11" />
          </linearGradient>

          <linearGradient id="brickGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b45d20" />
            <stop offset="60%" stopColor="#964713" />
            <stop offset="100%" stopColor="#78340c" />
          </linearGradient>

          <linearGradient id="brickGrad3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cd7833" />
            <stop offset="60%" stopColor="#b05c21" />
            <stop offset="100%" stopColor="#914515" />
          </linearGradient>

          {/* Vignette Gradient for Depth */}
          <radialGradient id="brickVignette" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="65%" stopColor="rgba(20,10,5,0.25)" />
            <stop offset="100%" stopColor="rgba(10,5,2,0.65)" />
          </radialGradient>
        </defs>

        <rect width="100%" height="100%" fill="url(#artisanBricks)" />
        <rect width="100%" height="100%" fill="url(#brickVignette)" />
      </svg>

      {/* 2. Top Architectural Lintel & Boutique Signboard */}
      <div className="absolute top-[4%] left-[6%] right-[6%] h-[15%] z-20 flex flex-col justify-center">
        {/* Dark Timber/Bronze Header Frame with Brass Fillet */}
        <div className="w-full h-full bg-gradient-to-b from-[#1e2617] via-[#151c10] to-[#0c1208] rounded-xl border-2 border-[#dda15e]/40 p-1.5 flex items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden">

          {/* Top & Bottom Brass Pinstripes */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#dda15e] to-transparent opacity-80" />
          <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#bc6c25] to-transparent opacity-60" />

          {/* Left Brass Lantern Sconce */}
          <div className="w-6 h-6 rounded-full bg-[#dda15e]/20 border border-[#dda15e]/50 flex items-center justify-center relative z-10 shadow-[0_0_12px_rgba(221,161,94,0.6)]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#fefae0] animate-pulse" />
          </div>

          {/* Center Gilded Signboard */}
          <div className="flex-1 mx-3 h-full bg-gradient-to-b from-[#11160e] to-[#080b06] rounded-lg border border-[#bc6c25]/40 flex flex-col items-center justify-center px-4 relative overflow-hidden">
            {/* Subtle glossy glare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />

            {/* Main Brand Title */}
            <span className="text-[#fefae0] font-black tracking-[0.28em] text-base sm:text-lg md:text-xl font-display uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              STORE
            </span>
            {/* Sub-label */}
            <span className="text-[#dda15e] text-[8px] sm:text-[9px] font-mono tracking-[0.35em] uppercase -mt-0.5 opacity-90">
              EST. 2026
            </span>
          </div>

          {/* Right Brass Lantern Sconce */}
          <div className="w-6 h-6 rounded-full bg-[#dda15e]/20 border border-[#dda15e]/50 flex items-center justify-center relative z-10 shadow-[0_0_12px_rgba(221,161,94,0.6)]">
            <div className="w-2.5 h-2.5 rounded-full bg-[#fefae0] animate-pulse" />
          </div>

        </div>
      </div>

      {/* 3. Boutique Scalloped Striped Awning / Canopy */}
      <div className="absolute top-[18.5%] left-[4%] right-[4%] h-[11%] z-30 pointer-events-none flex flex-col items-center">
        {/* Sloped Awning Fabric with Terracotta & Cream Stripes */}
        <div className="relative w-full h-[75%] rounded-t-sm shadow-[0_8px_20px_rgba(0,0,0,0.45)] overflow-hidden bg-[repeating-linear-gradient(90deg,#bc6c25_0px,#bc6c25_22px,#fefae0_22px,#fefae0_44px)] border-t-2 border-black/30">
          {/* Fabric Shadow & Highlights gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/30 pointer-events-none" />
        </div>

        {/* Scalloped Valance Fringe at bottom of awning */}
        <div className="relative w-full h-[25%] flex overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
            <div
              key={i}
              className={`flex-1 h-full rounded-b-full shadow-sm ${i % 2 === 0 ? "bg-[#bc6c25]" : "bg-[#fefae0]"
                } border-b border-black/30`}
            />
          ))}
        </div>

        {/* Deep drop shadow under the canopy */}
        <div className="w-[98%] h-[12px] bg-gradient-to-b from-black/50 via-black/20 to-transparent pointer-events-none -mt-0.5" />
      </div>

      {/* 4. Large Boutique Bay Window with Glowing Deli Interior */}
      <div className="absolute top-[28%] bottom-[4%] left-[6%] right-[6%] z-10 bg-[#161f12] rounded-b-lg border-[6px] border-[#222d1a] shadow-[0_16px_40px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col justify-between">

        {/* Interior Gourmet Deli Background */}
        <div className="relative w-full h-full flex flex-col justify-between bg-gradient-to-b from-[#fbf7ee] to-[#f0e7d5] overflow-hidden">

          {/* Warm Golden Pendant Lights & Ceiling Beams */}
          <div className="absolute top-0 left-0 right-0 h-[45%] flex justify-around pointer-events-none z-10">
            {/* Pendant 1 */}
            <div className="w-[12%] h-[16px] bg-[#fefae0] rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[8px] -left-8 w-[100px] h-[220px] bg-gradient-to-b from-[#dda15e]/35 via-[#fefae0]/15 to-transparent transform origin-top skew-x-12 blur-[10px]" />
            </div>
            {/* Pendant 2 */}
            <div className="w-[12%] h-[16px] bg-[#fefae0] rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[8px] -left-4 w-[80px] h-[220px] bg-gradient-to-b from-[#dda15e]/40 via-[#fefae0]/15 to-transparent blur-[8px]" />
            </div>
            {/* Pendant 3 */}
            <div className="w-[12%] h-[16px] bg-[#fefae0] rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[8px] -left-4 w-[80px] h-[220px] bg-gradient-to-b from-[#dda15e]/40 via-[#fefae0]/15 to-transparent blur-[8px]" />
            </div>
            {/* Pendant 4 */}
            <div className="w-[12%] h-[16px] bg-[#fefae0] rounded-full blur-[2px] mt-1 relative">
              <div className="absolute top-[8px] -left-0 w-[100px] h-[220px] bg-gradient-to-b from-[#dda15e]/35 via-[#fefae0]/15 to-transparent transform origin-top -skew-x-12 blur-[10px]" />
            </div>
          </div>

          {/* Perspective Warm Oak Herringbone / Plank Floor */}
          <div className="absolute bottom-0 left-0 right-0 h-[40%] -z-10">
            <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <rect width="100%" height="100%" fill="#bf8e58" />

              {/* Perspective Plank lines */}
              <line x1="0" y1="100" x2="25" y2="0" stroke="#9e703d" strokeWidth="1" />
              <line x1="16.6" y1="100" x2="33.3" y2="0" stroke="#9e703d" strokeWidth="1" />
              <line x1="33.3" y1="100" x2="41.6" y2="0" stroke="#9e703d" strokeWidth="1" />
              <line x1="50" y1="100" x2="50" y2="0" stroke="#9e703d" strokeWidth="1" />
              <line x1="66.6" y1="100" x2="58.3" y2="0" stroke="#9e703d" strokeWidth="1" />
              <line x1="83.3" y1="100" x2="66.6" y2="0" stroke="#9e703d" strokeWidth="1" />
              <line x1="100" y1="100" x2="75" y2="0" stroke="#9e703d" strokeWidth="1" />

              {/* Wood Plank joints */}
              <line x1="6" y1="22" x2="26" y2="22" stroke="#875d2f" strokeWidth="0.6" />
              <line x1="38" y1="42" x2="62" y2="42" stroke="#875d2f" strokeWidth="0.6" />
              <line x1="16" y1="72" x2="46" y2="72" stroke="#875d2f" strokeWidth="0.6" />
              <line x1="56" y1="78" x2="86" y2="78" stroke="#875d2f" strokeWidth="0.6" />
            </svg>
          </div>

          {/* Artisan Wood & Brass Deli Shelves */}
          <div className="absolute inset-0 pointer-events-none z-10">
            {/* Left Shelves with display items */}
            <svg className="absolute left-0 top-[24%] w-[32%] h-[58%]">
              {/* Upper Shelf */}
              <path d="M 0,22 L 54,42 L 90,42 L 36,22 Z" fill="#fdfbf7" stroke="#caa574" strokeWidth="0.8" />
              <path d="M 0,22 L 54,42 L 54,49 L 0,29 Z" fill="#e0c29b" />
              <path d="M 54,42 L 90,42 L 90,49 L 54,49 Z" fill="#c39d6b" />
              <path d="M 0,30 L 54,50 L 90,50 L 36,30 Z" fill="rgba(0,0,0,0.06)" />

              {/* Gourmet Bottle / Jar silhouettes on upper shelf */}
              <rect x="25" y="16" width="10" height="20" rx="2" fill="#bc6c25" opacity="0.65" />
              <rect x="42" y="22" width="14" height="16" rx="2" fill="#283618" opacity="0.6" />
              <rect x="62" y="20" width="12" height="18" rx="2" fill="#dda15e" opacity="0.75" />

              {/* Lower Shelf */}
              <path d="M 0,82 L 64,106 L 102,106 L 38,82 Z" fill="#fdfbf7" stroke="#caa574" strokeWidth="0.8" />
              <path d="M 0,82 L 64,106 L 64,114 L 0,90 Z" fill="#e0c29b" />
              <path d="M 64,106 L 102,106 L 102,114 L 64,114 Z" fill="#c39d6b" />

              {/* Gourmet Basket silhouettes on lower shelf */}
              <rect x="30" y="78" width="22" height="22" rx="3" fill="#8c5835" opacity="0.7" />
              <rect x="58" y="82" width="20" height="18" rx="3" fill="#bc6c25" opacity="0.65" />
            </svg>

            {/* Right Shelves with display items */}
            <svg className="absolute right-0 top-[24%] w-[32%] h-[58%]">
              {/* Upper Shelf */}
              <path d="M 120,22 L 66,42 L 30,42 L 84,22 Z" fill="#fdfbf7" stroke="#caa574" strokeWidth="0.8" />
              <path d="M 120,22 L 66,42 L 66,49 L 120,29 Z" fill="#e0c29b" />
              <path d="M 66,42 L 30,42 L 30,49 L 66,49 Z" fill="#c39d6b" />

              {/* Gourmet Jar silhouettes on upper right */}
              <rect x="48" y="20" width="12" height="18" rx="2" fill="#283618" opacity="0.65" />
              <rect x="66" y="22" width="14" height="16" rx="2" fill="#bc6c25" opacity="0.7" />
              <rect x="86" y="16" width="10" height="20" rx="2" fill="#dda15e" opacity="0.75" />

              {/* Lower Shelf */}
              <path d="M 120,82 L 56,106 L 18,106 L 82,82 Z" fill="#fdfbf7" stroke="#caa574" strokeWidth="0.8" />
              <path d="M 120,82 L 56,106 L 56,114 L 120,90 Z" fill="#e0c29b" />
              <path d="M 56,106 L 18,106 L 18,114 L 56,114 Z" fill="#c39d6b" />

              {/* Box / Package silhouettes on lower right */}
              <rect x="42" y="82" width="20" height="18" rx="3" fill="#bc6c25" opacity="0.65" />
              <rect x="68" y="78" width="22" height="22" rx="3" fill="#8c5835" opacity="0.7" />
            </svg>
          </div>

          {/* Centered Brand Title Silhouette visible through glass */}
          <div className="qr-store-label absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
            <span className="text-[#bc6c25]/30 font-display font-black text-3xl md:text-5xl uppercase tracking-[0.25em] drop-shadow-[0_1px_3px_rgba(255,255,255,0.7)]">
              Products
            </span>
          </div>

          {/* 5. Sliding Double Glass Doors (Animated on Scroll) */}
          <div className="absolute inset-0 z-30 pointer-events-none flex overflow-hidden">
            {/* Left Sliding Door */}
            <div className="qr-door-left w-1/2 h-full border-r-2 border-[#dda15e]/60 bg-gradient-to-r from-[#283618]/15 via-white/18 to-[#bc6c25]/12 backdrop-blur-[2px] shadow-[inset_0_0_25px_rgba(255,255,255,0.3)] relative pointer-events-auto flex flex-col justify-between will-change-transform">
              {/* Glass Diagonal Sheen */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />

              {/* Door Top Bronze Rail */}
              <div className="w-full h-3 bg-gradient-to-r from-[#222d1a] to-[#161f12] border-b border-black/40 shadow-sm" />

              {/* Frosted Kickplate at bottom */}
              <div className="w-full h-7 bg-gradient-to-t from-[#dda15e]/30 via-white/20 to-transparent border-t border-white/40 flex items-center justify-end pr-3">
                <div className="w-12 h-1 bg-[#dda15e]/50 rounded-full" />
              </div>

              {/* Door Bottom Bronze Rail */}
              <div className="w-full h-3.5 bg-gradient-to-r from-[#222d1a] to-[#161f12] border-t border-black/40 shadow-sm" />

              {/* Solid Polished Brass Door Handle (Left) */}
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-36 bg-gradient-to-r from-[#bc6c25] via-[#dda15e] to-[#bc6c25] border-2 border-white/80 rounded-full shadow-[0_6px_22px_rgba(0,0,0,0.5)] flex items-center justify-center">
                <div className="w-[1.5px] h-28 bg-white/90 rounded-full shadow-sm" />
              </div>
            </div>

            {/* Right Sliding Door */}
            <div className="qr-door-right w-1/2 h-full border-l-2 border-[#dda15e]/60 bg-gradient-to-l from-[#283618]/15 via-white/18 to-[#bc6c25]/12 backdrop-blur-[2px] shadow-[inset_0_0_25px_rgba(255,255,255,0.3)] relative pointer-events-auto flex flex-col justify-between will-change-transform">
              {/* Glass Diagonal Sheen */}
              <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-white/20 to-transparent pointer-events-none" />

              {/* Door Top Bronze Rail */}
              <div className="w-full h-3 bg-gradient-to-l from-[#222d1a] to-[#161f12] border-b border-black/40 shadow-sm" />

              {/* Frosted Kickplate at bottom */}
              <div className="w-full h-7 bg-gradient-to-t from-[#dda15e]/30 via-white/20 to-transparent border-t border-white/40 flex items-center justify-start pl-3">
                <div className="w-12 h-1 bg-[#dda15e]/50 rounded-full" />
              </div>

              {/* Door Bottom Bronze Rail */}
              <div className="w-full h-3.5 bg-gradient-to-l from-[#222d1a] to-[#161f12] border-t border-black/40 shadow-sm" />

              {/* Solid Polished Brass Door Handle (Right) */}
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-36 bg-gradient-to-r from-[#dda15e] via-[#bc6c25] to-[#8c4e1a] border-2 border-white/80 rounded-full shadow-[0_6px_22px_rgba(0,0,0,0.5)] flex items-center justify-center">
                <div className="w-[1.5px] h-28 bg-white/90 rounded-full shadow-sm" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 6. Polished Brass Threshold & HUD Badge */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#161f12]/95 text-[#fefae0] text-[9px] font-bold tracking-widest uppercase py-1.5 px-5 rounded-full border border-[#dda15e]/50 shadow-[0_4px_16px_rgba(0,0,0,0.5)] backdrop-blur-md pointer-events-none flex items-center space-x-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#dda15e] animate-pulse" />
        <span>Scroll to Enter Boutique</span>
      </div>

    </div>
  );
}
