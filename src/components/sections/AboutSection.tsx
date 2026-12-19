import Link from "next/link";
import { Play } from "lucide-react";
import { aboutContent } from "@/config/home";

export function AboutSection() {
  return (
    <section className="bg-black py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left Copy Column */}
          <div>
            <h2 className="font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {aboutContent.heading}
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-200 sm:text-base">
              {aboutContent.description}
            </p>

            <div className="mt-10">
              <Link
                href={aboutContent.ctaHref}
                className="inline-flex min-w-[200px] items-center justify-center rounded-md border border-[var(--color-primary)] bg-transparent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
              >
                {aboutContent.ctaLabel}
              </Link>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="overflow-hidden rounded-sm border border-[var(--color-primary)] bg-slate-950 shadow-2xl">
            {aboutContent.videoSrc ? (
              <video
                src={aboutContent.videoSrc}
                controls
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="relative flex aspect-video w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(0,139,153,0.22),transparent_48%),linear-gradient(135deg,#041a33_0%,#0f172a_48%,#020617_100%)] p-6 text-center">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:36px_36px]" />

                <p className="relative z-10 font-heading text-xl font-bold uppercase tracking-wider text-white sm:text-2xl lg:text-3xl">
                  Driving{" "}
                  <span className="text-[var(--color-primary)]">
                    Engineering
                  </span>{" "}
                  Excellence
                </p>

                <button
                  type="button"
                  aria-label="Play company overview video"
                  className="relative z-10 mt-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-primary)] bg-black/50 text-white backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[var(--color-primary)]"
                >
                  <Play className="ml-0.5 h-6 w-6 fill-current" />
                </button>

                {/* Simulated subtle video bar */}
                <div className="absolute right-4 bottom-3 left-4 z-10 flex items-center gap-3 text-xs text-slate-300">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>0:00 / {aboutContent.videoDuration}</span>
                  <div className="h-0.5 flex-1 rounded-full bg-white/25">
                    <div className="h-full w-1/12 rounded-full bg-[var(--color-primary)]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
