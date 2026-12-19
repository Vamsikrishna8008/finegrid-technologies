import Link from "next/link";
import { keyServices } from "@/config/home";

export function KeyServicesSection() {
  return (
    <section className="bg-[#040e18] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <h2 className="font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl lg:text-[42px]">
          Key Services
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {keyServices.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex min-h-[82px] items-center rounded-lg border border-[var(--color-primary)]/70 bg-transparent px-6 py-5 transition-all duration-200 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]/10"
            >
              <span className="text-base font-medium leading-snug text-white transition-colors group-hover:text-white">
                {service.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
