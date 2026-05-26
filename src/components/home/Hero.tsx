"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ChevronDown, Phone, Award, Star, MapPin, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";
import ConcreteStaircase from "@/components/three/ConcreteStaircase";

const TRUST_CHIPS = [
  { icon: Award, label: "A+ BBB Rated" },
  { icon: Star, label: "5.0★ Rated" },
  { icon: Clock, label: "25+ Years" },
  { icon: MapPin, label: "5-State Service" },
];

export default function Hero() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToNext = () => {
    const next = document.getElementById("stats");
    next?.scrollIntoView({ behavior: "smooth" });
  };

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="relative min-h-screen bg-pcc-black flex items-center overflow-hidden texture-overlay">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-pcc-black via-pcc-black to-pcc-charcoal pointer-events-none" />

      {/* Red accent line - top */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-pcc-red z-20" />

      {/* 3D Staircase — right side. pointer-events-none on mobile so CTAs stay tappable */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-[42%] opacity-90 pointer-events-none lg:pointer-events-auto">
        <ConcreteStaircase />
        {/* Gradient blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-pcc-black via-pcc-black/60 to-transparent lg:via-pcc-black/20 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-pcc-black/80 via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Content */}
      <div className="container-pcc relative z-10 pt-32 pb-24">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Eyebrow */}
            <motion.p variants={item} className="eyebrow">
              Commercial &amp; Residential Concrete — Since 2000
            </motion.p>

            {/* H1 */}
            <motion.h1
              variants={item}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-[80px] font-black uppercase text-pcc-white leading-[1.0] tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              POURED TO
              <br />
              PERFECTION
              <br />
              SINCE 2000
              <span className="text-pcc-red">.</span>
            </motion.h1>

            {/* Lead */}
            <motion.p
              variants={item}
              className="text-base sm:text-lg text-pcc-silver leading-relaxed max-w-lg"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Full-service concrete and masonry for residential and commercial
              projects across Minnesota and the upper Midwest.{" "}
              <strong className="text-pcc-white font-medium">On time. On budget. Built to last.</strong>
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2"
            >
              <Link href="/contact" className="btn btn-primary px-7 py-4 text-base">
                Get a Free Estimate
              </Link>
              <Link href="/portfolio" className="btn btn-ghost px-7 py-4 text-base">
                View Our Work
              </Link>
            </motion.div>

            {/* Trust chips */}
            <motion.div
              variants={item}
              className="flex flex-wrap gap-3 pt-3"
            >
              {TRUST_CHIPS.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 px-4 py-2 border border-pcc-graphite/60 rounded-sm bg-pcc-charcoal/40 backdrop-blur-sm"
                >
                  <Icon className="w-3.5 h-3.5 text-pcc-red" strokeWidth={2} />
                  <span
                    className="text-xs text-pcc-concrete uppercase tracking-widest font-medium"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Phone */}
            <motion.div variants={item}>
              <a
                href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
                className="inline-flex items-center gap-2 text-pcc-concrete hover:text-pcc-white transition-colors duration-200"
                style={{ fontFamily: "var(--font-label)", letterSpacing: "0.05em" }}
              >
                <Phone className="w-4 h-4 text-pcc-red" strokeWidth={1.5} />
                <span className="text-sm uppercase tracking-wider">{SITE.phone}</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={scrollToNext}
        aria-label="Scroll to next section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-pcc-graphite hover:text-pcc-red transition-colors duration-200"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown className="w-7 h-7" strokeWidth={1.5} />
        </motion.div>
      </button>
    </section>
  );
}

