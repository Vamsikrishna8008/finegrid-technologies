"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Layers } from "lucide-react";
import { featuredProjects } from "@/config/home";
import { cn } from "@/lib/utils";

function getRelativeOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function FeaturedProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(featuredProjects.length / 2)
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const total = featuredProjects.length;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section className="relative overflow-hidden bg-black py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl lg:text-[42px]">
          Featured Projects
        </h2>
      </div>

      {/* Layered Coverflow Stage */}
      <div className="relative mx-auto mt-10 flex h-[390px] max-w-[1440px] items-center justify-center px-4 sm:h-[440px] sm:px-6 lg:h-[480px]">
        {/* Left Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous project"
          className="absolute left-3 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-black/70 text-white transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] sm:left-6 sm:h-11 sm:w-11"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Cards */}
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          {featuredProjects.map((project, index) => {
            const offset = getRelativeOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);

            if (absOffset > 3) return null;

            const isCenter = offset === 0;
            const scale = isCenter ? 1 : Math.max(0.62, 1 - absOffset * 0.14);
            const opacity = isCenter ? 1 : Math.max(0.38, 1 - absOffset * 0.22);
            const zIndex = 30 - absOffset * 5;
            const hasImage = Boolean(project.image && !brokenImages[project.id]);

            return (
              <div
                key={project.id}
                style={{
                  transform: `translateX(calc(${offset} * clamp(95px, 13.5vw, 185px))) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
                className={cn(
                  "absolute h-[350px] w-[225px] overflow-hidden rounded-2xl border bg-slate-900 shadow-2xl transition-all duration-500 ease-out sm:h-[400px] sm:w-[260px] lg:h-[440px] lg:w-[290px]",
                  absOffset > 2 && "hidden md:block",
                  isCenter
                    ? "border-white/25 ring-1 ring-white/10"
                    : "cursor-pointer border-white/10 hover:border-[var(--color-primary)]/50"
                )}
              >
                <div
                  className={cn(
                    "relative h-full w-full bg-gradient-to-b",
                    project.accent
                  )}
                >
                  {hasImage ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      onError={() =>
                        setBrokenImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 pb-20 text-center">
                      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px]" />
                      <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-black/35 text-[var(--color-primary)] backdrop-blur-sm">
                        <Layers className="h-7 w-7" />
                      </div>
                      <span className="relative z-10 mt-4 rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-slate-200">
                        {project.category}
                      </span>
                    </div>
                  )}

                  {/* Bottom Caption Overlay */}
                  <div className="absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/90 via-black/75 to-transparent px-5 pt-10 pb-5 text-center">
                    {isCenter ? (
                      <Link
                        href={project.href}
                        className="font-heading text-base font-semibold text-white transition-colors hover:text-[var(--color-primary)] sm:text-lg"
                      >
                        {project.title}
                      </Link>
                    ) : (
                      <p className="font-heading text-sm font-medium text-white/95 sm:text-base">
                        {project.title}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next project"
          className="absolute right-3 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-black/70 text-white transition-colors hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] sm:right-6 sm:h-11 sm:w-11"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
