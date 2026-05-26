"use client";

import { motion } from "framer-motion";
import { Clock, Users, ShieldCheck, TrendingUp, type LucideIcon } from "lucide-react";
import { WHY_PCC } from "@/lib/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  Clock,
  Users,
  ShieldCheck,
  TrendingUp,
};

export default function WhyPCC() {
  return (
    <section className="bg-pcc-black texture-overlay section-pad relative overflow-hidden">
      {/* Rebar grid background */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1280 600"
          preserveAspectRatio="xMidYMid slice"
          className="opacity-[0.04]"
        >
          {/* Horizontal rebar lines */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={`h-${i}`}
              x1="0"
              y1={i * 55}
              x2="1280"
              y2={i * 55}
              stroke="#E8252A"
              strokeWidth="1.5"
            />
          ))}
          {/* Vertical rebar lines */}
          {Array.from({ length: 20 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={i * 70}
              y1="0"
              x2={i * 70}
              y2="600"
              stroke="#C7C9CC"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      <div className="container-pcc relative z-10">
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <p className="eyebrow">Why Choose Us</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-pcc-white tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            WHY BUILD WITH PCC
          </h2>
          <div className="w-12 h-1 bg-pcc-red rounded-sm" />
        </div>

        {/* Reason blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_PCC.map((block, i) => {
            const Icon = ICON_MAP[block.icon] ?? Clock;
            return (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
                className="group flex flex-col gap-5 p-8 border border-pcc-graphite/40 hover:border-pcc-red/50 rounded-sm transition-all duration-300 hover:bg-pcc-charcoal/40 relative"
              >
                {/* Red corner accent on hover */}
                <div className="absolute top-0 left-0 w-0 h-[3px] bg-pcc-red group-hover:w-full transition-all duration-300 ease-out rounded-sm" />

                <div className="w-12 h-12 rounded-sm bg-pcc-graphite/40 border border-pcc-graphite/60 flex items-center justify-center group-hover:border-pcc-red/50 group-hover:bg-pcc-red/10 transition-all duration-200">
                  <Icon
                    className="w-5 h-5 text-pcc-red"
                    strokeWidth={1.5}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <h3
                    className="text-sm font-bold uppercase tracking-wide text-pcc-white"
                    style={{ fontFamily: "var(--font-label)", letterSpacing: "0.08em" }}
                  >
                    {block.title}
                  </h3>
                  <p
                    className="text-sm text-pcc-concrete leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {block.body}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

