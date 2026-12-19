import type { Metadata } from "next";
import Link from "next/link";
import { Play } from "lucide-react";
import { PageBanner } from "@/components/sections/PageBanner";
import { KeyHighlightsSection } from "@/components/sections/KeyHighlightsSection";
import { aboutPageContent } from "@/config/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Finegrid Technologies, our engineering simulation expertise, mission, and multidisciplinary approach.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title={aboutPageContent.bannerTitle}
        backgroundImage={aboutPageContent.bannerImage}
      />

      {/* Organization Section */}
      <section className="bg-black py-14 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
            {/* Left Content */}
            <div>
              <div className="rounded-sm bg-[#040e18] px-6 py-7 sm:px-8 sm:py-8">
                <h2 className="font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl lg:text-[42px]">
                  {aboutPageContent.organizationHeading}
                </h2>
              </div>

              <div className="mt-7 space-y-5 text-sm leading-7 text-slate-200 sm:text-base">
                {aboutPageContent.organizationParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Right Video Card + Meet Our Team Button */}
            <div>
              <div className="overflow-hidden rounded-sm border border-[var(--color-primary)] bg-slate-950 shadow-2xl">
                {aboutPageContent.videoSrc ? (
                  <video
                    src={aboutPageContent.videoSrc}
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

                    <div className="absolute right-4 bottom-3 left-4 z-10 flex items-center gap-3 text-xs text-slate-300">
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>0:00 / {aboutPageContent.videoDuration}</span>
                      <div className="h-0.5 flex-1 rounded-full bg-white/25">
                        <div className="h-full w-1/12 rounded-full bg-[var(--color-primary)]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6">
                <Link
                  href="/our-team"
                  className="inline-flex min-w-[200px] items-center justify-center rounded-md border border-[var(--color-primary)] bg-transparent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
                >
                  Meet Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Approach */}
      <section className="bg-black pb-16 text-white lg:pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {aboutPageContent.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-white/10 bg-[#040e18] p-7 transition-colors hover:border-[var(--color-primary)]/60"
              >
                <h3 className="font-heading text-xl font-bold italic text-white">
                  {pillar.title}
                </h3>
                <span className="mt-2 block h-0.5 w-10 bg-[var(--color-primary)]" />
                <p className="mt-4 text-sm leading-7 text-slate-200">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <KeyHighlightsSection />

      {/* Team & Contact CTA */}
      <section className="bg-black py-16 text-white lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-zinc-950/90 px-6 py-10 sm:px-10 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-heading text-2xl font-bold italic text-white sm:text-3xl">
              Meet the Specialists Behind Our Work
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Explore our leadership team or get in touch to discuss your next
              engineering simulation challenge.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/our-team"
              className="rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
            >
              Our Team
            </Link>
            <Link
              href="/contact"
              className="rounded-md border border-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
