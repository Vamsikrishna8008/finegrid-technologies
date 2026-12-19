import Link from "next/link";

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  backgroundImage?: string;
}

export function HeroSection({
  title = "Specialists In Piping Analysis",
  subtitle = "Engineering Simulation Consultant",
  ctaLabel = "Read Our Case Studies",
  ctaHref = "/case-studies",
  backgroundImage = "/images/hero/hero-bg.jpg",
}: HeroSectionProps) {
  return (
    <section
      className="relative flex min-h-screen w-full flex-col justify-center bg-slate-900 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${backgroundImage}')` }}
    >
      {/* Dark Scrim Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[var(--color-hero-overlay)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/35 to-transparent" />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-16 lg:px-10">
        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white drop-shadow-md sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p className="mt-4 text-lg font-normal text-slate-100 drop-shadow-sm sm:text-xl">
            {subtitle}
          </p>

          <div className="mt-8">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-md border-[1.5px] border-[var(--color-primary)] bg-black/35 px-7 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-[var(--color-primary)]"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}