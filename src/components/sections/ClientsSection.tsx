import { clientLogos } from "@/config/home";
import { cn } from "@/lib/utils";

export function ClientsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16 text-slate-950 lg:py-24">
      {/* Subtle concentric decorative ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[64px] border-sky-100/70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-[32px] border-slate-200/70"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Heading */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-heading text-3xl font-bold italic tracking-tight text-black sm:text-4xl lg:text-[42px]">
            Our Clients
          </h2>
          <span className="mt-2 h-1 w-36 rounded-full bg-[var(--color-primary)]" />
        </div>

        {/* Circular Logo Badge Grid */}
        <div className="mt-12 grid grid-cols-2 justify-items-center gap-5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 lg:gap-6">
          {clientLogos.map((client) => (
            <div
              key={client.id}
              title={client.name}
              className="flex h-24 w-24 flex-col items-center justify-center rounded-full border border-slate-100 bg-white p-3 text-center shadow-[0_6px_24px_rgba(15,23,42,0.08)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(15,23,42,0.12)] sm:h-28 sm:w-28"
            >
              {client.image ? (
                <img
                  src={client.image}
                  alt={client.name}
                  className="h-14 w-14 object-contain"
                />
              ) : (
                <>
                  <span
                    className={cn(
                      "font-heading text-xl font-bold tracking-tight",
                      client.color
                    )}
                  >
                    {client.abbr}
                  </span>
                  <span className="mt-1 line-clamp-2 text-[10px] font-medium leading-tight text-slate-500">
                    {client.name}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
