import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "@/components/sections/PageBanner";
import { TeamGridSection } from "@/components/sections/TeamGridSection";
import { teamPageContent } from "@/config/about";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the engineering leaders and simulation specialists at Finegrid Technologies.",
};

export default function OurTeamPage() {
  return (
    <>
      <PageBanner
        title={teamPageContent.bannerTitle}
        backgroundImage={teamPageContent.bannerImage}
      />

      <TeamGridSection />

      {/* Bottom CTA */}
      <section className="border-t border-white/10 bg-[#040e18] py-14 text-white lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center lg:flex-row lg:px-10 lg:text-left">
          <div>
            <h2 className="font-heading text-2xl font-bold italic text-white sm:text-3xl">
              Work With Our Engineering Team
            </h2>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              Have a challenging CFD, FEA, vibration, or piping project? Let&apos;s
              talk.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-md bg-[var(--color-primary)] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
