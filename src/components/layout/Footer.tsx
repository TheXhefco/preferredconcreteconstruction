import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { NAV_LINKS, SERVICES, SITE } from "@/lib/constants";
import PCCLogo from "@/components/shared/PCCLogo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-pcc-black text-pcc-silver texture-overlay"
      aria-label="Site footer"
    >
      <div className="relative z-10">
        {/* Main footer columns */}
        <div className="container-pcc py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-pcc-graphite/30">
          {/* Column 1 — Brand */}
          <div className="flex flex-col gap-6">
            <PCCLogo className="h-10 w-auto" variant="light" />
            <p
              className="text-sm leading-relaxed text-pcc-concrete max-w-xs"
              style={{ fontFamily: "var(--font-body)" }}
            >
              A full-service concrete and masonry contractor serving Minnesota
              and the upper Midwest since 2000.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-pcc-concrete hover:text-pcc-red transition-colors duration-200"
              >
                <ExternalLink className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a
                href={SITE.houzz}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Houzz"
                className="text-pcc-concrete hover:text-pcc-red transition-colors duration-200"
              >
                <ExternalLink className="w-5 h-5" strokeWidth={1.5} />
              </a>
              <a
                href={SITE.bbb}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs font-medium tracking-wider uppercase text-pcc-graphite hover:text-pcc-red transition-colors duration-200"
                style={{ fontFamily: "var(--font-label)" }}
                aria-label="A+ BBB Rated"
              >
                A+ BBB
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3
              className="eyebrow text-pcc-red mb-6"
            >
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-pcc-concrete hover:text-pcc-white transition-colors duration-200"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Services */}
          <div>
            <h3 className="eyebrow text-pcc-red mb-6">Services</h3>
            <ul className="flex flex-col gap-3">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/services#${s.id}`}
                    className="text-sm text-pcc-concrete hover:text-pcc-white transition-colors duration-200"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="eyebrow text-pcc-red mb-6">Contact Us</h3>
            <address
              className="not-italic flex flex-col gap-4"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <a
                href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
                className="flex items-center gap-3 text-sm text-pcc-concrete hover:text-pcc-white transition-colors duration-200"
              >
                <Phone className="w-4 h-4 flex-shrink-0 text-pcc-red" strokeWidth={1.5} />
                {SITE.phone}
              </a>
              <a
                href={`tel:${SITE.phoneTollFree.replace(/[^0-9]/g, "")}`}
                className="flex items-center gap-3 text-sm text-pcc-concrete hover:text-pcc-white transition-colors duration-200"
              >
                <Phone className="w-4 h-4 flex-shrink-0 text-pcc-graphite" strokeWidth={1.5} />
                {SITE.phoneTollFree} (Toll-Free)
              </a>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-start gap-3 text-sm text-pcc-concrete hover:text-pcc-white transition-colors duration-200"
              >
                <Mail className="w-4 h-4 flex-shrink-0 text-pcc-red mt-0.5" strokeWidth={1.5} />
                {SITE.email}
              </a>
              <div className="flex items-start gap-3 text-sm text-pcc-concrete">
                <MapPin className="w-4 h-4 flex-shrink-0 text-pcc-graphite mt-0.5" strokeWidth={1.5} />
                {SITE.address}
              </div>
              <div className="flex items-start gap-3 text-sm text-pcc-concrete">
                <Clock className="w-4 h-4 flex-shrink-0 text-pcc-graphite mt-0.5" strokeWidth={1.5} />
                Mon—Fri, 8:00 AM — 5:00 PM
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="container-pcc py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-pcc-graphite"
            style={{ fontFamily: "var(--font-label)", letterSpacing: "0.05em" }}
          >
            © {currentYear} Preferred Concrete Construction, Inc. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="text-xs text-pcc-graphite hover:text-pcc-red transition-colors duration-200 uppercase tracking-wider"
              style={{ fontFamily: "var(--font-label)" }}
            >
              Privacy Policy
            </Link>
            <span className="text-xs text-pcc-graphite/50 uppercase tracking-wider" style={{ fontFamily: "var(--font-label)" }}>
              A+ BBB Rated · 5.0★ Google
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

