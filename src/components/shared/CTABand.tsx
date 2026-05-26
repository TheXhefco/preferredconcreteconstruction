"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { SITE } from "@/lib/constants";

interface CTABandProps {
  heading?: string;
  subheading?: string;
}

export default function CTABand({
  heading = "LET'S BUILD SOMETHING SOLID.",
  subheading = "Free estimates. No pressure. Just honest, expert concrete work.",
}: CTABandProps) {
  return (
    <section className="bg-pcc-red texture-overlay py-20 md:py-28 relative overflow-hidden">
      {/* Decorative stepped shapes */}
      <div className="absolute right-0 bottom-0 opacity-[0.08] pointer-events-none">
        <svg width="400" height="300" viewBox="0 0 400 300" fill="none">
          <rect x="200" y="200" width="200" height="100" fill="white" />
          <rect x="260" y="130" width="140" height="80" fill="white" />
          <rect x="320" y="60" width="80" height="80" fill="white" />
        </svg>
      </div>

      <div className="container-pcc relative z-10 flex flex-col items-center text-center gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-pcc-white leading-tight"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {heading}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-lg text-pcc-white/80 max-w-md"
          style={{ fontFamily: "var(--font-body)" }}
        >
          {subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-2"
        >
          <Link
            href="/contact"
            className="btn btn-ghost border-white text-white hover:bg-white hover:text-pcc-red px-8 py-3.5"
          >
            Get a Free Estimate
          </Link>
          <a
            href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
            className="flex items-center gap-2 text-pcc-white font-medium text-lg hover:text-white/80 transition-colors"
            style={{ fontFamily: "var(--font-label)", letterSpacing: "0.05em" }}
          >
            <Phone className="w-5 h-5" strokeWidth={1.5} />
            {SITE.phone}
          </a>
        </motion.div>
      </div>
    </section>
  );
}

