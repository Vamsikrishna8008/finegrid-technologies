import Link from "next/link";
import { footerLegalLinks, footerSections } from "@/config/navigation";
import { siteConfig } from "@/config/site";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7v-6.96h-2.34V11.3H12V9.31c0-2.32 1.42-3.59 3.49-3.59.99 0 1.85.07 2.1.11v2.43h-1.44c-1.13 0-1.35.54-1.35 1.32v1.72h2.7l-.35 2.74h-2.35V21H19a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M21.58 7.19a2.51 2.51 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.81.42a2.51 2.51 0 0 0-1.77 1.77A26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.51 2.51 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.81-.42a2.51 2.51 0 0 0 1.77-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

const socialItems = [
  { name: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedInIcon },
  { name: "Facebook", href: siteConfig.socials.facebook, Icon: FacebookIcon },
  { name: "YouTube", href: siteConfig.socials.youtube, Icon: YouTubeIcon },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      {/* Subtle bottom-left decorative arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-[26px] border-[var(--color-primary)]/20"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-10 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-[1.3fr_1fr_1.3fr_0.8fr_1.15fr_0.95fr] xl:gap-8">
          {/* Brand & Social Links */}
          <div className="flex flex-col items-start sm:col-span-2 md:col-span-3 lg:col-span-3 xl:col-span-1 xl:items-center xl:text-center">
            <Link href="/" className="group flex flex-col items-start xl:items-center">
              <span className="flex items-center justify-center rounded-lg bg-white px-3 py-2 shadow-md transition-transform group-hover:scale-[1.02]">
                <img
                  src={siteConfig.logoUrl}
                  alt={siteConfig.name}
                  className="h-14 w-auto object-contain"
                />
              </span>
              <span className="mt-3 max-w-[200px] text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-slate-300">
                {siteConfig.tagline}
              </span>
            </Link>

            <div className="mt-5 flex items-center gap-3">
              {socialItems.map(({ name, href, Icon }) => {
                const isConfigured = Boolean(href);
                return (
                  <a
                    key={name}
                    href={href || "#"}
                    aria-label={name}
                    {...(isConfigured
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex h-8 w-8 items-center justify-center rounded bg-white/85 text-black transition-colors hover:bg-[var(--color-primary)] hover:text-white"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h2 className="font-heading text-lg font-semibold tracking-tight text-white">
                {section.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm leading-snug text-slate-200 transition-colors hover:text-[var(--color-primary)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal Links */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {footerLegalLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-white transition-colors hover:text-[var(--color-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-white/15 py-5 text-center">
        <p className="px-6 text-sm text-slate-200">
          ©{siteConfig.copyrightYear} {siteConfig.name}. All Rights Reserved
        </p>
      </div>
    </footer>
  );
}
