"use client";

import * as React from "react";

export function ProfileHeader() {
  return (
    <header className="relative">
      <div className="flex items-center gap-4">
        <div
          className={[
            "relative h-20 w-20 sm:h-24 sm:w-24 rounded-full",
            "bg-[rgba(255,255,255,0.03)] border border-[rgba(168,85,247,0.35)]",
            "backdrop-blur-[10px] overflow-hidden",
          ].join(" ")}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.42),transparent_55%),radial-gradient(circle_at_80%_70%,rgba(124,58,237,0.30),transparent_58%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(168,85,247,0.20),transparent_40%,rgba(168,85,247,0.15))]" />
          <div className="absolute -bottom-6 left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-[rgba(168,85,247,0.18)] blur-[12px]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="display text-[26px] leading-none text-[rgba(245,245,250,0.96)] drop-shadow-[0_0_16px_rgba(168,85,247,0.25)]">
              ✦
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <h1 className="display text-[clamp(2.1rem,6vw,3.1rem)] leading-[0.96] tracking-[-0.02em]">
            Stellar Links
          </h1>
          <p className="mono mt-2 text-[14px] leading-[1.5] text-[rgba(245,245,250,0.72)]">
            One neon-violet profile. Six destinations. Tap and go.
          </p>
        </div>
      </div>

      <div className="mt-5 h-px w-full bg-[rgba(255,255,255,0.08)]" aria-hidden="true" />
    </header>
  );
}