"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const HIGHLIGHTS = [
  "A+ BBB Rating since 2005",
  "5.0★ on Google & Houzz",
  "On-time, on-budget delivery",
  "100+ years combined crew experience",
];

export default function AboutStrip() {
  return (
    <section className="bg-pcc-charcoal texture-overlay section-pad overflow-hidden">
      <div className="container-pcc">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image collage */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="relative h-[480px] lg:h-[560px]"
          >
            {/* Main image */}
            <div className="absolute inset-0 rounded-sm overflow-hidden border border-pcc-graphite/50">
              <Image
                src="/images/555918733_24903169462610536_8863476350792745521_n.jpg"
                alt="Construction crew at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pcc-black/50 to-transparent" />
            </div>

            {/* Secondary image overlay */}
            <div className="absolute -bottom-6 -right-6 w-48 h-36 rounded-sm overflow-hidden border-2 border-pcc-charcoal shadow-xl">
              <Image
                src="/images/556299432_24903169575943858_7672140273102319734_n.jpg"
                alt="Concrete finisher at work"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>

            {/* Experience badge */}
            <div className="absolute top-6 left-6 bg-pcc-red px-5 py-4 rounded-sm shadow-lg">
              <p
                className="text-3xl font-black text-pcc-white leading-none"
                style={{ fontFamily: "var(--font-display)" }}
              >
                25+
              </p>
              <p
                className="text-xs uppercase tracking-widest text-pcc-white/80 font-medium mt-1"
                style={{ fontFamily: "var(--font-label)" }}
              >
                Years of Excellence
              </p>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <p className="eyebrow">Who We Are</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-pcc-white leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              ONE OF MINNESOTA&apos;S LEADING CONCRETE CONTRACTORS
            </h2>

            <div className="w-12 h-1 bg-pcc-red rounded-sm" />

            <p
              className="text-pcc-silver leading-relaxed text-base sm:text-lg"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Founded in 2000 and backed by over 100 years of combined
              experience, Preferred Concrete Construction has earned a
              reputation for complete customer satisfaction and on-time,
              on-budget delivery — from small sidewalks to multi-million-dollar
              projects for the Midwest&apos;s top general contractors.
            </p>

            <ul className="flex flex-col gap-3">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-pcc-concrete"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <CheckCircle
                    className="w-4 h-4 text-pcc-red flex-shrink-0"
                    strokeWidth={2}
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-medium text-pcc-red hover:text-pcc-white transition-colors duration-200 group"
                style={{ fontFamily: "var(--font-label)", letterSpacing: "0.08em", textTransform: "uppercase" }}
              >
                Our Story
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                  strokeWidth={2}
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

