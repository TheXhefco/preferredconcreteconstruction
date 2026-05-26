"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Building2, Layers, Layers3, ArrowRight, type LucideIcon } from "lucide-react";
import TiltCard from "@/components/shared/TiltCard";
import { SERVICES } from "@/lib/constants";

const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  Building2,
  Layers,
  Layers3,
};

export default function ServicesPreview() {
  return (
    <section className="bg-pcc-fog section-pad">
      <div className="container-pcc">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-14">
          <p className="eyebrow">What We Do</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-pcc-charcoal tracking-tight max-w-2xl leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            FULL-SERVICE CONCRETE &amp; MASONRY
          </h2>
          <div className="w-12 h-1 bg-pcc-red rounded-sm" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon] ?? Home;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: "easeOut",
                }}
              >
                <TiltCard>
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex flex-col h-full bg-pcc-white border border-pcc-silver hover:border-pcc-red transition-all duration-300 rounded-sm overflow-hidden shadow-[0_2px_4px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_4px_8px_rgba(0,0,0,0.08),0_16px_40px_rgba(0,0,0,0.14)]"
                  >
                    {/* Red top accent bar */}
                    <div className="h-[3px] w-0 group-hover:w-full bg-pcc-red transition-all duration-300 ease-out" />

                    <div className="p-7 flex flex-col gap-4 flex-1">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-sm bg-pcc-fog flex items-center justify-center border border-pcc-silver group-hover:border-pcc-red group-hover:bg-pcc-red/5 transition-all duration-200">
                        <Icon
                          className="w-5 h-5 text-pcc-graphite group-hover:text-pcc-red transition-colors duration-200"
                          strokeWidth={1.5}
                        />
                      </div>

                      <div className="flex flex-col gap-2 flex-1">
                        <h3
                          className="text-base font-bold uppercase tracking-tight text-pcc-charcoal group-hover:text-pcc-red transition-colors duration-200"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {service.title}
                        </h3>
                        <p
                          className="text-sm text-pcc-graphite leading-relaxed flex-1"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {service.description.split(".")[0]}.
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-medium text-pcc-red uppercase tracking-wider group-hover:gap-2.5 transition-all duration-200"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        Learn More
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Link href="/services" className="btn btn-outline">
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

