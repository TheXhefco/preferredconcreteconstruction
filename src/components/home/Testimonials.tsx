"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Award } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants";

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-pcc-star text-pcc-star" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const count = TESTIMONIALS.length;

  const prev = () => setActive((a) => (a - 1 + count) % count);
  const next = () => setActive((a) => (a + 1) % count);

  const t = TESTIMONIALS[active];

  return (
    <section className="bg-pcc-fog section-pad">
      <div className="container-pcc">
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-4 mb-14">
          <p className="eyebrow">5.0 ★ Rated</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-pcc-charcoal tracking-tight leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            WHAT OUR CLIENTS SAY
          </h2>
          <div className="w-12 h-1 bg-pcc-red rounded-sm" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* All testimonial cards (desktop grid) */}
          <div className="hidden lg:grid col-span-3 grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
                className="flex flex-col gap-4 p-7 bg-pcc-white border border-pcc-silver rounded-sm shadow-[0_2px_4px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.08)] hover:border-pcc-concrete transition-colors duration-200"
              >
                <StarRating count={t.rating} />
                <p
                  className="text-sm text-pcc-graphite leading-relaxed flex-1"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  &ldquo;{t.summary}&rdquo;
                </p>
                {t.highlight && (
                  <span
                    className="text-[10px] uppercase tracking-widest font-medium px-2.5 py-1 bg-pcc-red/10 text-pcc-red border border-pcc-red/20 rounded-sm self-start"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {t.highlight}
                  </span>
                )}
                <div className="flex items-center justify-between pt-2 border-t border-pcc-silver">
                  <div>
                    <p
                      className="text-sm font-semibold text-pcc-charcoal"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="text-xs text-pcc-graphite mt-0.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {t.badge ? `${t.badge} · ` : ""}{t.reviews} · {t.date}
                    </p>
                  </div>
                  <span
                    className="text-[10px] uppercase tracking-wider text-pcc-graphite"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    via {t.source}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile carousel */}
          <div className="lg:hidden col-span-1">
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="flex flex-col gap-4 p-7 bg-pcc-white border border-pcc-silver rounded-sm shadow-md"
                >
                  <StarRating count={t.rating} />
                  <p
                    className="text-sm text-pcc-graphite leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    &ldquo;{t.summary}&rdquo;
                  </p>
                  {t.highlight && (
                    <span
                      className="text-[10px] uppercase tracking-widest px-2.5 py-1 bg-pcc-red/10 text-pcc-red border border-pcc-red/20 rounded-sm self-start"
                      style={{ fontFamily: "var(--font-label)" }}
                    >
                      {t.highlight}
                    </span>
                  )}
                  <div className="flex items-center justify-between pt-2 border-t border-pcc-silver">
                    <div>
                      <p className="text-sm font-semibold text-pcc-charcoal">{t.name}</p>
                      <p className="text-xs text-pcc-graphite mt-0.5">{t.date}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-pcc-graphite" style={{ fontFamily: "var(--font-label)" }}>
                      via {t.source}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="flex items-center justify-center gap-4 mt-6">
                <button
                  onClick={prev}
                  className="p-2 border border-pcc-silver rounded-sm hover:border-pcc-red hover:text-pcc-red transition-colors duration-200"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                </button>
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      aria-label={`Go to review ${i + 1}`}
                      className={`w-2 h-2 rounded-full transition-all duration-200 ${
                        i === active ? "bg-pcc-red w-4" : "bg-pcc-concrete"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={next}
                  className="p-2 border border-pcc-silver rounded-sm hover:border-pcc-red hover:text-pcc-red transition-colors duration-200"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BBB badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex items-center justify-center gap-4"
        >
          <div className="flex items-center gap-3 px-6 py-4 bg-pcc-white border border-pcc-silver rounded-sm shadow-sm">
            <Award className="w-8 h-8 text-pcc-red" strokeWidth={1.5} />
            <div>
              <p
                className="text-sm font-bold text-pcc-charcoal uppercase tracking-wide"
                style={{ fontFamily: "var(--font-label)" }}
              >
                A+ BBB Rating
              </p>
              <p className="text-xs text-pcc-graphite" style={{ fontFamily: "var(--font-body)" }}>
                Better Business Bureau · Since 2005
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

