"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";
import { NAV_LINKS, SITE_NAME } from "@/lib/constants";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={twMerge(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-bg-cream/90 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8 py-4">
          {/* Logo */}
          <Link
            href="/"
            className={twMerge(
              "font-heading text-xl md:text-2xl font-bold transition-colors duration-300",
              scrolled ? "text-text-dark" : "text-white"
            )}
          >
            {SITE_NAME}
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={twMerge(
                    "text-sm font-medium transition-colors duration-300 hover:opacity-80",
                    scrolled ? "text-text-dark" : "text-white"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Button variant="secondary" size="sm" href="/get-involved#donate">
                Donate
              </Button>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={twMerge(
              "relative z-50 flex md:hidden h-10 w-10 items-center justify-center rounded-lg transition-colors",
              scrolled ? "text-text-dark" : "text-white"
            )}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <div className="flex flex-col gap-1.5">
              <span
                className={twMerge(
                  "block h-0.5 w-6 rounded-full transition-all duration-300 origin-center",
                  mobileOpen
                    ? "rotate-45 translate-y-2 bg-text-dark"
                    : scrolled
                    ? "bg-text-dark"
                    : "bg-white"
                )}
              />
              <span
                className={twMerge(
                  "block h-0.5 w-6 rounded-full transition-all duration-300",
                  mobileOpen
                    ? "opacity-0"
                    : scrolled
                    ? "bg-text-dark"
                    : "bg-white"
                )}
              />
              <span
                className={twMerge(
                  "block h-0.5 w-6 rounded-full transition-all duration-300 origin-center",
                  mobileOpen
                    ? "-rotate-45 -translate-y-2 bg-text-dark"
                    : scrolled
                    ? "bg-text-dark"
                    : "bg-white"
                )}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Mobile drawer overlay */}
      <div
        className={twMerge(
          "fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden",
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile drawer */}
      <div
        className={twMerge(
          "fixed top-0 right-0 z-40 h-full w-72 bg-bg-cream shadow-2xl transition-transform duration-300 ease-out md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav className="flex flex-col gap-2 pt-24 px-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-lg font-medium text-text-dark py-3 border-b border-bg-oat transition-colors hover:text-green-primary"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-6">
            <Button
              variant="secondary"
              size="md"
              href="/get-involved#donate"
              className="w-full text-center"
              onClick={() => setMobileOpen(false)}
            >
              Donate
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
