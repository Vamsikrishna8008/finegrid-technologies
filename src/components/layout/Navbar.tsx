"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { mainNavLinks, type NavLinkItem } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function isLinkActive(link: NavLinkItem, pathname: string) {
  if (link.href === "/") return pathname === "/";
  if (pathname.startsWith(link.href)) return true;
  return Boolean(link.children?.some((child) => pathname.startsWith(child.href)));
}

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen]);

  const closeMobileMenu = () => setIsMobileOpen(false);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
          isScrolled
            ? "border-b border-white/10 bg-slate-950/90 py-3 backdrop-blur-md"
            : "bg-transparent py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Logo */}
          <Link href="/" className="group flex shrink-0 items-center">
            <span className="flex items-center justify-center rounded-md bg-white px-2.5 py-1 shadow-sm transition-transform group-hover:scale-[1.02]">
              <img
                src={siteConfig.logoUrl}
                alt={siteConfig.name}
                className="h-9 w-auto object-contain sm:h-10"
              />
            </span>
            <span className="sr-only">{siteConfig.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
            {mainNavLinks.map((link) => {
              const isActive = isLinkActive(link, pathname);

              if (link.children?.length) {
                return (
                  <div key={link.href} className="group relative py-2">
                    <Link
                      href={link.href}
                      className={cn(
                        "relative whitespace-nowrap py-1 text-sm font-medium transition-colors hover:text-white",
                        isActive ? "text-white" : "text-slate-200/90"
                      )}
                    >
                      {link.label}
                      {isActive && (
                        <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[var(--color-primary)]" />
                      )}
                    </Link>

                    {/* Hover / Focus Dropdown */}
                    <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 pt-2 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <div className="relative min-w-[140px] overflow-hidden rounded-md border border-white/10 bg-black/95 py-1.5 shadow-2xl backdrop-blur-md">
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-[var(--color-primary)]"
                        />
                        {link.children.map((child) => {
                          const isChildActive = pathname === child.href;
                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block whitespace-nowrap px-4 py-2 text-center text-sm font-medium transition-colors hover:bg-white/10 hover:text-white",
                                isChildActive
                                  ? "text-[var(--color-primary)]"
                                  : "text-slate-100"
                              )}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative whitespace-nowrap py-1 text-sm font-medium transition-colors hover:text-white",
                    isActive ? "text-white" : "text-slate-200/90"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-[var(--color-primary)]" />
                  )}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className="ml-1 shrink-0 whitespace-nowrap rounded-md bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)] xl:ml-2 xl:px-5 xl:py-2.5"
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isMobileOpen}
            className="rounded-md p-2 text-white transition-colors hover:bg-white/10 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile Left Slide-In Sidebar Drawer */}
      <div
        aria-hidden={!isMobileOpen}
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          isMobileOpen ? "pointer-events-auto" : "pointer-events-none"
        )}
      >
        {/* Dark Blurred Backdrop */}
        <div
          onClick={closeMobileMenu}
          className={cn(
            "absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300",
            isMobileOpen ? "opacity-100" : "opacity-0"
          )}
        />

        {/* Floating Close Button on Right Side of Overlay */}
        <button
          type="button"
          onClick={closeMobileMenu}
          aria-label="Close navigation menu"
          className={cn(
            "absolute top-5 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-all duration-300 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)]",
            isMobileOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"
          )}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left Sidebar Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={cn(
            "relative flex h-full w-[80vw] max-w-[320px] flex-col border-r border-white/10 bg-[#050b14] shadow-2xl transition-transform duration-300 ease-out",
            isMobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {/* Drawer Logo Header */}
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="flex items-center"
            >
              <span className="flex items-center justify-center rounded-md bg-white px-2.5 py-1 shadow-sm">
                <img
                  src={siteConfig.logoUrl}
                  alt={siteConfig.name}
                  className="h-9 w-auto object-contain"
                />
              </span>
              <span className="sr-only">{siteConfig.name}</span>
            </Link>
          </div>

          {/* Drawer Links */}
          <nav className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1.5">
              {mainNavLinks.map((link) => {
                const isActive = isLinkActive(link, pathname);

                if (link.children?.length) {
                  const isExpanded = openDropdown === link.href;
                  return (
                    <li key={link.href}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === link.href ? null : link.href
                          )
                        }
                        aria-expanded={isExpanded}
                        className={cn(
                          "flex w-full items-center justify-between rounded-md px-3 py-3 text-left text-base font-medium transition-colors",
                          isActive
                            ? "text-[var(--color-primary)]"
                            : "text-white hover:bg-white/5"
                        )}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 text-slate-300 transition-transform duration-200",
                            isExpanded && "rotate-180 text-[var(--color-primary)]"
                          )}
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mt-1 ml-3 space-y-1 border-l border-[var(--color-primary)]/40 pl-3">
                          {link.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={closeMobileMenu}
                                className={cn(
                                  "block rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                                  pathname === child.href
                                    ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                                )}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMobileMenu}
                      className={cn(
                        "block rounded-md px-3 py-3 text-base font-medium transition-colors",
                        isActive
                          ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                          : "text-white hover:bg-white/5"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-white/10 pt-6">
              <Link
                href="/contact"
                onClick={closeMobileMenu}
                className="block w-full rounded-md bg-[var(--color-primary)] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[var(--color-primary-hover)]"
              >
                Contact Us
              </Link>
            </div>
          </nav>
        </aside>
      </div>
    </>
  );
}
