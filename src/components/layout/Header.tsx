"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS, SITE } from "@/lib/constants";
import PCCLogo from "@/components/shared/PCCLogo";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const transparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          transparent
            ? "bg-transparent"
            : "bg-pcc-charcoal/95 backdrop-blur-sm border-b border-pcc-graphite/40 shadow-[0_2px_24px_rgba(0,0,0,0.4)]"
        } ${scrolled ? "py-3" : "py-5"}`}
        style={{ fontFamily: "var(--font-label)" }}
      >
        <div className="container-pcc flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" aria-label="Preferred Concrete Construction — Home">
            <PCCLogo
              className={`transition-all duration-300 ${scrolled ? "h-9" : "h-11"}`}
              variant="light"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link text-xs tracking-widest uppercase font-medium transition-colors duration-200 ${
                  transparent
                    ? "text-pcc-silver hover:text-pcc-white"
                    : "text-pcc-concrete hover:text-pcc-white"
                } ${pathname === link.href ? "text-pcc-white" : ""}`}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-2 text-xs tracking-widest font-medium text-pcc-concrete hover:text-pcc-white transition-colors duration-200 uppercase"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2} />
              {SITE.phone}
            </a>
            <Link href="/contact" className="btn btn-primary text-sm px-5 py-2.5">
              Free Estimate
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded text-pcc-silver hover:text-pcc-white transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[999] bg-pcc-black flex flex-col"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-pcc-graphite/40">
              <PCCLogo className="h-9" variant="light" />
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-pcc-silver hover:text-pcc-white"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex-1 flex flex-col justify-center px-8 gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 + 0.1, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between py-4 border-b border-pcc-graphite/30 text-3xl font-bold uppercase tracking-tight transition-colors duration-200 ${
                      pathname === link.href
                        ? "text-pcc-red"
                        : "text-pcc-white hover:text-pcc-red"
                    }`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {link.label}
                    <ChevronRight className="w-6 h-6 opacity-40" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom call-to-action — pb-24 clears the fixed MobileBar */}
            <div className="px-8 pt-6 pb-24 flex flex-col gap-3 border-t border-pcc-graphite/40">
              <a
                href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
                className="btn btn-ghost w-full justify-center text-sm"
              >
                <Phone className="w-4 h-4" />
                {SITE.phone}
              </a>
              <Link
                href="/contact"
                className="btn btn-primary w-full justify-center"
              >
                Get a Free Estimate
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
