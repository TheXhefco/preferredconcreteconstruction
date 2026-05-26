"use client";

import { motion } from "framer-motion";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import { STATS } from "@/lib/constants";

export default function StatsBar() {
  return (
    <section id="stats" className="bg-pcc-charcoal texture-overlay py-0">
      <div className="container-pcc">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-pcc-graphite/40">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.08,
                ease: "easeOut",
              }}
              className="flex flex-col items-center justify-center text-center px-6 py-10 lg:py-14 gap-2 hover:bg-pcc-graphite/20 transition-colors duration-300"
            >
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                decimals={stat.decimals ?? 0}
                style={{ fontFamily: "var(--font-display)" }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-pcc-red leading-none"
              />
              <p
                className="text-xs uppercase tracking-widest text-pcc-concrete font-medium"
                style={{ fontFamily: "var(--font-label)" }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

