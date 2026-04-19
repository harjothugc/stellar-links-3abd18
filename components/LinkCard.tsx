"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import type { StellarLink } from "@/lib/client/stellarLinks";

export function LinkCard({
  link,
  index,
}: {
  link: StellarLink;
  index: number;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${link.title} — open destination`}
      className="group block"
    >
      <div
        data-neon-card="true"
        className={[
          "relative w-full",
          "rounded-[20px] border",
          "border-[rgba(168,85,247,0.26)]",
          "bg-[rgba(255,255,255,0.03)]",
          "backdrop-blur-[10px]",
          "p-5 sm:p-6",
          "transition-[transform,background-color,border-color,box-shadow] duration-200 ease-out",
          "hover:border-[rgba(168,85,247,0.48)]",
          "hover:shadow-[0_0_0_1px_rgba(168,85,247,0.18),0_0_42px_rgba(168,85,247,0.16)]",
          "active:scale-[0.99]",
          "focus-visible:outline-none focus-visible:focus-ring",
        ].join(" ")}
      >
        <div className="flex items-start gap-4">
          <div
            className={[
              "mt-0.5 grid h-12 w-12 place-items-center rounded-[16px]",
              "bg-[rgba(168,85,247,0.13)] border border-[rgba(168,85,247,0.28)]",
              "shadow-[0_0_0_1px_rgba(168,85,247,0.08)]",
              "transition duration-200 ease-out",
              "group-hover:bg-[rgba(168,85,247,0.18)]",
            ].join(" ")}
            aria-hidden="true"
          >
            <span className="text-[22px]">{link.emoji}</span>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <div className="min-w-0">
                <div className="mono text-xs uppercase tracking-[0.24em] text-[rgba(245,245,250,0.62)]">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="display mt-2 text-[22px] leading-[1.1] text-[rgba(245,245,250,0.95)]">
                  {link.title}
                </h3>
              </div>

              <div className="mt-1 shrink-0">
                <ArrowUpRight className="h-5 w-5 text-[rgba(168,85,247,0.95)] transition-transform duration-200 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[1px]" />
              </div>
            </div>

            <p className="mono mt-2 text-[13.5px] leading-[1.55] text-[rgba(245,245,250,0.74)]">
              {link.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-4 h-px w-full bg-[rgba(168,85,247,0.18)]" aria-hidden="true" />
        <div className="mt-3 flex items-center justify-between">
          <span className="mono text-xs text-[rgba(245,245,250,0.62)]">
            tap to open
          </span>
          <span className="mono text-xs text-[rgba(168,85,247,0.86)]">
            neon prompt
          </span>
        </div>
      </div>
    </a>
  );
}