"use client";

import { useState, type FormEvent } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import { officeLocations } from "@/config/home";
import { cn } from "@/lib/utils";

interface FormState {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  message: string;
}

const initialFormState: FormState = {
  fullName: "",
  email: "",
  countryCode: "",
  phone: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [submitted, setSubmitted] = useState(false);
  const [openOfficeId, setOpenOfficeId] = useState<string>(
    officeLocations[0]?.id ?? ""
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialFormState);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-black py-16 text-white lg:py-24"
    >
      {/* Subtle decorative right ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-28 h-72 w-72 -translate-y-1/2 rounded-full border-[26px] border-white/5"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left Card: Get In Touch Form */}
          <div className="rounded-2xl border border-white/15 bg-black/70 p-7 sm:p-9">
            <h2 className="font-heading text-3xl font-bold italic leading-tight tracking-tight text-white sm:text-4xl">
              Get In Touch
              <br />
              With Us
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="block text-sm font-medium text-white"
                >
                  Full Name*
                </label>
                <input
                  id="contact-fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, fullName: e.target.value }))
                  }
                  className="mt-2 w-full rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none ring-2 ring-transparent transition focus:ring-[var(--color-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-white"
                >
                  Email*
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="mt-2 w-full rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none ring-2 ring-transparent transition focus:ring-[var(--color-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-countryCode"
                  className="block text-sm font-medium text-white"
                >
                  Country Code*
                </label>
                <input
                  id="contact-countryCode"
                  type="text"
                  required
                  placeholder="+91"
                  value={form.countryCode}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      countryCode: e.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none ring-2 ring-transparent transition focus:ring-[var(--color-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm font-medium text-white"
                >
                  Phone No*
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="mt-2 w-full rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none ring-2 ring-transparent transition focus:ring-[var(--color-primary)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-white"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  className="mt-2 w-full resize-y rounded-md bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none ring-2 ring-transparent transition focus:ring-[var(--color-primary)]"
                />
              </div>

              {submitted && (
                <div className="flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Thank you! Your inquiry has been captured locally. Connect
                    this form to <code>/api/contact</code> to send emails.
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-md bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                Submit
              </button>
            </form>
          </div>

          {/* Right Card: Our Offices Accordion */}
          <div className="rounded-2xl border border-white/15 bg-black/70 p-7 sm:p-9">
            <h2 className="border-b border-white/25 pb-4 font-heading text-3xl font-bold italic tracking-tight text-white sm:text-4xl">
              Our Offices
            </h2>

            <div className="mt-6 space-y-4">
              {officeLocations.map((office) => {
                const isOpen = openOfficeId === office.id;
                return (
                  <div
                    key={office.id}
                    className="overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1a]"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenOfficeId((prev) =>
                          prev === office.id ? "" : office.id
                        )
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/5"
                    >
                      <span className="font-heading text-base font-semibold text-white sm:text-lg">
                        {office.title}
                      </span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 shrink-0 text-white transition-transform duration-200",
                          isOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {isOpen && (
                      <div className="space-y-5 px-6 pb-7 text-sm leading-7 text-slate-200 sm:text-base">
                        <div>
                          <p className="font-medium text-white">
                            {office.companyName}
                          </p>
                          {office.addressLines.map((line) => (
                            <p key={line}>{line}</p>
                          ))}
                        </div>

                        <div>
                          <p className="font-semibold text-white">Contact:</p>
                          {office.phones.map((phone) => (
                            <p key={phone}>
                              <a
                                href={`tel:${phone.replace(/\s+/g, "")}`}
                                className="transition-colors hover:text-[var(--color-primary)]"
                              >
                                {phone}
                              </a>
                            </p>
                          ))}
                        </div>

                        <div>
                          <p className="font-semibold text-white">Email:</p>
                          <a
                            href={`mailto:${office.email}`}
                            className="transition-colors hover:text-[var(--color-primary)]"
                          >
                            {office.email}
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
