"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const textLinks = [
  { href: "/", label: "Home" },
  { href: "/register", label: "Register" },
];

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    // Close the menu when the window widens to the desktop layout.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-gold/40 bg-brand-navy text-brand-light">
      <nav
        aria-label="Main"
        className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
      >
        <Link
          href="/"
          onClick={closeMenu}
          className={`flex min-w-0 items-center gap-3 rounded-md ${focusRing}`}
        >
          <Image
            src="/logo/ucc-alumni-assoc-logo.png"
            alt="Unida Christian Colleges Alumni Association logo"
            width={2765}
            height={2730}
            sizes="48px"
            className="h-auto w-12 shrink-0 object-contain"
          />

          <span className="min-w-0">
            <span className="block font-heading text-base font-bold leading-tight text-brand-light sm:text-lg">
              UCC Alumni Association
            </span>
            <span className="block text-sm text-brand-light/80">
              Unida Christian Colleges
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 text-sm font-medium lg:flex">
          {textLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-sm border-b-2 py-1 transition-colors duration-200 hover:text-brand-gold motion-reduce:transition-none ${focusRing} ${
                  active
                    ? "border-brand-gold text-brand-gold"
                    : "border-transparent text-brand-light"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {/*
          <Link
            href="/payment"
            aria-current={pathname === "/payment" ? "page" : undefined}
            className={`rounded-lg border border-brand-gold px-4 py-2 text-brand-gold transition-colors duration-200 hover:bg-brand-gold hover:text-brand-ink motion-reduce:transition-none ${focusRing}`}
          >
            Payment Portal
          </Link>
          */}
          {/*
          <Link
            href="/check-in"
            aria-current={pathname === "/check-in" ? "page" : undefined}
            className={`rounded-lg bg-brand-gold px-4 py-2 font-semibold text-brand-ink transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${focusRing}`}
          >
            Check In
          </Link>
          */}
        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-light/30 text-brand-light lg:hidden ${focusRing}`}
        >
          {menuOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
        </button>

        {/* Mobile navigation: floats over the page; inert while closed */}
        <div
          id="mobile-menu"
          inert={!menuOpen}
          className={`absolute inset-x-0 top-full border-b border-brand-gold/40 bg-brand-navy px-4 pb-5 pt-2 shadow-lg transition duration-200 ease-out motion-reduce:transition-none sm:px-6 lg:hidden ${
            menuOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 text-base font-medium">
            {textLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-3 transition-colors duration-200 hover:bg-brand-light/10 motion-reduce:transition-none ${focusRing} ${
                    active ? "text-brand-gold" : "text-brand-light"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            {/*}
            <Link
              href="/payment"
              onClick={closeMenu}
              aria-current={pathname === "/payment" ? "page" : undefined}
              className={`rounded-lg border border-brand-gold px-3 py-3 text-center font-semibold text-brand-gold ${focusRing}`}
            >
              Payment Portal
            </Link>
            */}
            {/*
            <Link
              href="/check-in"
              onClick={closeMenu}
              aria-current={pathname === "/check-in" ? "page" : undefined}
              className={`rounded-lg bg-brand-gold px-3 py-3 text-center font-semibold text-brand-ink ${focusRing}`}
            >
              Check In
            </Link>
            */}
          </div>
        </div>
      </nav>
    </header>
  );
}
