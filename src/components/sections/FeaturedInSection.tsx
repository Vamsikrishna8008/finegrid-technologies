"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { featuredInItems } from "@/config/home";

export function FeaturedInSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const total = featuredInItems.length;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const orderedItems = [
    ...featuredInItems.slice(activeIndex),
    ...featuredInItems.slice(0, activeIndex),
  ];

  return (
    <section className="relative overflow-hidden bg-black py-16 text-white lg:py-20">
      {/* Subtle decorative left brand ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 h-64 w-64 -translate-y-1/2 rounded-full border-[26px] border-[var(--color-primary)]/20"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl lg:text-[42px]">
          As Featured In
        </h2>
      </div>

      {/* Full-width cards track so peeking card keeps natural proportions on all laptops */}
      <div className="relative z-10 mt-10 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-stretch gap-6 lg:gap-8">
            {orderedItems.map((item, idx) => {
              const hasImage = Boolean(item.image && !brokenImages[item.id]);
              const isActive = idx === 0;

              return (
                <article
                  key={item.id}
                  onClick={() => {
                    if (!isActive) handleNext();
                  }}
                  className={`w-full shrink-0 rounded-2xl border border-white/15 bg-zinc-950/95 p-5 transition-all duration-300 sm:p-6 md:w-[680px] lg:w-[760px] xl:w-[820px] ${
                    isActive
                      ? "opacity-100"
                      : "hidden cursor-pointer opacity-75 hover:opacity-95 md:block"
                  }`}
                >
                  <div className="grid h-full grid-cols-1 items-center gap-6 sm:grid-cols-[220px_1fr] lg:grid-cols-[255px_1fr]">
                    {/* Thumbnail */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-slate-300 sm:aspect-[4/4.1]">
                      {hasImage ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          onError={() =>
                            setBrokenImages((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(0,139,153,0.24),transparent_55%),linear-gradient(145deg,#08203a_0%,#0f172a_100%)] p-5 text-center text-white">
                          <Newspaper className="h-10 w-10 text-[var(--color-primary)]" />
                          <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                            {item.tag}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex min-w-0 flex-col justify-center">
                      <span className="font-heading text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {item.publication}
                      </span>

                      <h3 className="mt-3 font-heading text-lg font-medium leading-snug text-white sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-300">
                        {item.excerpt}
                      </p>

                      <div className="mt-6">
                        <Link
                          href={item.href}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center justify-center rounded-md border border-[var(--color-primary)] bg-transparent px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
                        >
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="relative z-10 mt-10 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous feature"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-transparent text-white transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next feature"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-transparent text-white transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
