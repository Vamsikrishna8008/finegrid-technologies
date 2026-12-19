"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Activity } from "lucide-react";
import { industryShowcaseItems } from "@/config/home";
import { cn } from "@/lib/utils";

export function IndustryShowcaseSection() {
  const [activeId, setActiveId] = useState<string>(industryShowcaseItems[0].id);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const activeItem =
    industryShowcaseItems.find((item) => item.id === activeId) ??
    industryShowcaseItems[0];

  const hasValidImage = Boolean(activeItem.image && !brokenImages[activeItem.id]);

  return (
    <section className="relative bg-black py-14 text-white lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Interactive Industry Tabs */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industryShowcaseItems.map((item) => {
            const isActive = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-all",
                  isActive
                    ? "border-[var(--color-primary)]/70 bg-slate-900/90 text-white"
                    : "border-white/20 bg-transparent text-white/90 hover:border-[var(--color-primary)]/50 hover:bg-white/5"
                )}
              >
                <span className="text-sm font-medium italic leading-tight">
                  {item.label}
                </span>
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded border transition-colors",
                    isActive
                      ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                      : "border-white/30 bg-transparent text-white group-hover:border-[var(--color-primary)]"
                  )}
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Preview Panel */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:grid-cols-[240px_1fr] lg:gap-10">
          <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-slate-200 via-slate-100 to-cyan-50 shadow-lg">
            {hasValidImage ? (
              <img
                src={activeItem.image}
                alt={activeItem.title}
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [activeItem.id]: true }))
                }
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,0.22),transparent_62%),linear-gradient(135deg,#e2e8f0_0%,#cbd5e1_100%)] p-5 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-400/50 bg-white/80 text-[var(--color-primary)] shadow-sm">
                  <Activity className="h-7 w-7" />
                </div>
                <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-700">
                  CFD / FEA Preview
                </span>
                <span className="mt-1 text-[11px] text-slate-600">
                  {activeItem.title}
                </span>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {activeItem.title}
            </h2>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-slate-200 sm:text-base">
              {activeItem.description}{" "}
              <Link
                href={activeItem.href}
                className="font-medium text-[var(--color-primary)] underline-offset-4 transition-colors hover:underline"
              >
                Learn More
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
