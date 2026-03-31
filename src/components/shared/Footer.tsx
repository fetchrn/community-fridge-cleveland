import Link from "next/link";
import {
  SITE_NAME,
  SITE_TAGLINE,
  FOOTER_PAGES,
  FOOTER_ACTIONS,
  SOCIAL_LINKS,
  DONATE_INFO,
} from "@/lib/constants";

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="22,4 12,13 2,4" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#2B2118] text-white/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Logo + tagline + social */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-xl font-bold text-white">
              {SITE_NAME}
            </p>
            <p className="mt-3 text-sm leading-relaxed">{SITE_TAGLINE}</p>
            <div className="mt-5 flex items-center gap-4">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={SOCIAL_LINKS.email}
                className="text-white/50 hover:text-white transition-colors"
                aria-label="Email"
              >
                <EmailIcon />
              </a>
            </div>
          </div>

          {/* Col 2: Pages */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Pages
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_PAGES.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Take Action */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Take Action
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_ACTIONS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Donate Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Donate
            </h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wide">
                  Venmo
                </p>
                <p className="mt-0.5 text-white">{DONATE_INFO.venmo}</p>
              </div>
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wide">
                  PayPal
                </p>
                <p className="mt-0.5 text-white break-all">
                  {DONATE_INFO.paypal}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <p>
            &copy; 2026 Community Fridge Cleveland. Not a 501(c)(3). Just
            neighbors.
          </p>
          <p>
            Built with{" "}
            <span role="img" aria-label="love">
              
            </span>{" "}
            by Dakshit Raj
          </p>
        </div>
      </div>
    </footer>
  );
}
