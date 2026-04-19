"use client";

import React, { useMemo, useState } from "react";

type BioLink = {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
  href: string;
};

export default function Page() {
  const links: BioLink[] = useMemo(
    () => [
      {
        id: "portfolio",
        emoji: "🚀",
        title: "Portfolio",
        subtitle: "Selected work & experiments",
        href: "https://example.com",
      },
      {
        id: "newsletter",
        emoji: "📡",
        title: "Signal Newsletter",
        subtitle: "Short notes, zero fluff",
        href: "https://example.com",
      },
      {
        id: "github",
        emoji: "🧠",
        title: "GitHub",
        subtitle: "Code, templates, tiny tools",
        href: "https://example.com",
      },
      {
        id: "talks",
        emoji: "🎙️",
        title: "Talks & Workshops",
        subtitle: "Build in public — in person",
        href: "https://example.com",
      },
      {
        id: "contact",
        emoji: "✉️",
        title: "Contact",
        subtitle: "Let’s collaborate",
        href: "https://example.com",
      },
      {
        id: "social",
        emoji: "🛰️",
        title: "Socials",
        subtitle: "Follow along, stay updated",
        href: "https://example.com",
      },
    ],
    []
  );

  const [selected, setSelected] = useState<BioLink | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  return (
    <div className="min-h-[100dvh] bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="pointer-events-none fixed inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_15%_10%,rgba(124,92,255,0.16),transparent_55%),radial-gradient(45%_45%_at_90%_25%,rgba(124,92,255,0.10),transparent_60%),radial-gradient(70%_70%_at_50%_110%,rgba(124,92,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 [background:linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0)_30%,rgba(0,0,0,0.22)_100%)]" />
      </div>

      <main className="relative mx-auto max-w-xl px-4 pb-16 pt-10 sm:px-6">
        <header className="space-y-5">
          <div className="flex items-center gap-4">
            <div
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-full border border-[color:rgba(124,92,255,0.45)] bg-[radial-gradient(circle_at_30%_30%,rgba(124,92,255,0.35),transparent_55%)] shadow-[0_0_0_1px_rgba(124,92,255,0.18),0_0_28px_rgba(124,92,255,0.18)]"
              aria-hidden="true"
            >
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-[26px] sm:text-[28px]" aria-hidden="true">
                  ✦
                </span>
              </div>
            </div>

            <div className="min-w-0">
              <h1
                className="font-display text-[clamp(2.1rem,5vw,3.1rem)] leading-[0.95] tracking-tight"
                data-testid="title"
              >
                Stellar Links
              </h1>
              <p
                className="mt-2 font-body text-[15.5px] leading-[1.6] text-[color:rgba(255,255,255,0.86)]"
                data-testid="tagline"
              >
                Neon-violet shortcuts for the things you actually want people to tap.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[color:rgba(124,92,255,0.28)] bg-[rgba(0,0,0,0.22)] p-4 sm:p-5 backdrop-blur">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-2">
                  <span className="font-mono text-xs tracking-[0.12em] uppercase text-[color:rgba(255,255,255,0.70)]">
                    READY
                  </span>
                  <span className="h-[8px] w-[8px] rounded-full bg-[color:var(--accent)] shadow-[0_0_18px_rgba(124,92,255,0.55)]" />
                </div>
                <p className="mt-2 font-mono text-sm leading-[1.55] text-[color:rgba(255,255,255,0.86)]">
                  Tap a card to open instantly. Your selected destination will show up below.
                </p>
              </div>
              <div className="shrink-0 rounded-xl border border-[color:rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] px-3 py-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[color:rgba(255,255,255,0.68)]">
                  links
                </p>
                <p className="mt-0.5 font-mono text-sm text-[color:rgba(255,255,255,0.92)]">
                  {links.length} total
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-8" aria-label="Stellar Links card list">
          <div className="space-y-4">
            {links.map((l, index) => (
              <a
                key={l.id}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group block"
                onClick={() => {
                  setHasInteracted(true);
                  setSelected(l);
                }}
                data-testid={`link-card-${l.id}`}
              >
                <article
                  className="relative overflow-hidden rounded-2xl border border-[color:rgba(124,92,255,0.25)] bg-[rgba(0,0,0,0.20)] p-4 sm:p-5 backdrop-blur transition-transform duration-200 will-change-transform
                             group-hover:-translate-y-[1px] group-hover:border-[color:rgba(124,92,255,0.55)] group-hover:shadow-[0_0_0_1px_rgba(124,92,255,0.22),0_0_26px_rgba(124,92,255,0.22)]"
                >
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <div className="absolute -left-20 -top-20 h-44 w-44 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.35),transparent_60%)] blur-[2px]" />
                    <div className="absolute -bottom-24 -right-24 h-56 w-56 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,92,255,0.18),transparent_62%)] blur-[1px]" />
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      className="flex h-12 w-12 sm:h-13 sm:w-13 items-center justify-center rounded-xl border border-[color:rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.25)]
                                 text-[26px] shadow-[0_0_18px_rgba(124,92,255,0.15)]"
                      aria-hidden="true"
                    >
                      {l.emoji}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-display text-[22px] leading-[1.1] tracking-tight sm:text-[24px]">
                          {l.title}
                        </h2>
                        <span className="font-mono text-xs tracking-[0.12em] uppercase text-[color:rgba(255,255,255,0.62)]">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-2 font-mono text-[14px] leading-[1.6] text-[color:rgba(255,255,255,0.78)]">
                        {l.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-[color:rgba(255,255,255,0.66)]">
                      tap to launch
                    </span>
                    <span className="font-mono text-xs text-[color:var(--accent)] opacity-100 transition-opacity duration-200 group-hover:opacity-90">
                      ↗
                    </span>
                  </div>
                </article>
              </a>
            ))}
          </div>
        </section>

        <section className="mt-8" aria-label="Selection result">
          <div
            className="rounded-2xl border border-[color:rgba(255,255,255,0.10)] bg-[rgba(0,0,0,0.18)] p-4 sm:p-5 backdrop-blur"
            data-testid="result"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[color:rgba(255,255,255,0.70)]">
                  selected destination
                </p>
                <div className="mt-2 min-h-[44px]">
                  {selected ? (
                    <div className="flex items-center gap-3">
                      <span className="text-[22px]" aria-hidden="true">
                        {selected.emoji}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-[20px] leading-[1.1] tracking-tight">
                          {selected.title}
                        </p>
                        <p className="mt-1 font-mono text-sm text-[color:rgba(255,255,255,0.78)]">
                          Opens in a new tab
                        </p>
                      </div>
                    </div>
                  ) : (
                    <p
                      className="font-mono text-sm text-[color:rgba(255,255,255,0.72)]"
                      data-testid="result-empty"
                    >
                      {hasInteracted ? "Tap another card to switch destinations." : "Choose a card above to see what you picked."}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 rounded-xl border border-[color:rgba(124,92,255,0.25)] bg-[rgba(0,0,0,0.22)] px-3 py-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[color:rgba(255,255,255,0.66)]">
                  status
                </p>
                <p className="mt-0.5 font-mono text-sm text-[color:rgba(255,255,255,0.92)]">
                  ready
                  <span className="ml-2 inline-block h-[8px] w-[8px] translate-y-[1px] rounded-full bg-[color:var(--accent)] shadow-[0_0_18px_rgba(124,92,255,0.55)]" />
                </p>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-10">
          <p className="font-mono text-xs leading-[1.7] text-[color:rgba(255,255,255,0.62)]">
            Tip: Replace the destination URLs in this page with your real links.
          </p>
        </footer>
      </main>
    </div>
  );
}