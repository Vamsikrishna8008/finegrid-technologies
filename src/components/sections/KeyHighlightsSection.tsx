import { CheckCircle2, Star, Handshake, HardHat } from "lucide-react";
import { highlightsContent, type HighlightStat } from "@/config/home";

const iconMap: Record<HighlightStat["id"], typeof CheckCircle2> = {
  projects: CheckCircle2,
  countries: Star,
  experience: Handshake,
  professionals: HardHat,
};

export function KeyHighlightsSection() {
  return (
    <section className="bg-[#040e18] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Text */}
          <div>
            <h2 className="font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl lg:text-[42px]">
              {highlightsContent.heading}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-slate-200 sm:text-base">
              {highlightsContent.description}
            </p>
          </div>

          {/* Right 2x2 Stats Grid */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:gap-x-12 sm:gap-y-12">
            {highlightsContent.stats.map((stat) => {
              const Icon = iconMap[stat.id];
              return (
                <div key={stat.id} className="flex flex-col items-start">
                  <Icon
                    className="h-8 w-8 text-[var(--color-primary)]"
                    strokeWidth={2}
                  />
                  <span className="mt-3 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 text-sm text-slate-200 sm:text-base">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
