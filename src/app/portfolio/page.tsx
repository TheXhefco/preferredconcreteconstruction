"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SectionHero from "@/components/shared/SectionHero";
import CTABand from "@/components/shared/CTABand";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

const CATEGORIES = ["All", "Residential", "Commercial", "Multi-Family", "Masonry"];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === active);

  return (
    <>
      <SectionHero
        eyebrow="Our Portfolio"
        title="PROJECTS BUILT TO LAST."
        subtitle="Browse a selection of residential, commercial, multi-family, and masonry projects across Minnesota and the upper Midwest."
        image="/images/557253078_24903169542610528_8588830710325608867_n.jpg"
      />

      <section className="bg-pcc-fog section-pad">
        <div className="container-pcc">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 text-xs font-medium uppercase tracking-widest border rounded-sm transition-all duration-200 ${
                  active === cat
                    ? "bg-pcc-red text-pcc-white border-pcc-red"
                    : "bg-transparent text-pcc-graphite border-pcc-concrete hover:border-pcc-red hover:text-pcc-red"
                }`}
                style={{ fontFamily: "var(--font-label)" }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            <AnimatePresence>
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="group relative aspect-[4/3] rounded-sm overflow-hidden border border-pcc-silver cursor-pointer"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-pcc-black/80 via-pcc-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Slide-up label */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                    <span
                      className="text-[10px] uppercase tracking-widest text-pcc-red font-medium"
                      style={{ fontFamily: "var(--font-label)" }}
                    >
                      {project.category} · {project.year}
                    </span>
                    <p
                      className="text-sm font-bold text-pcc-white mt-1"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {project.title}
                    </p>
                    <p
                      className="text-xs text-pcc-concrete mt-0.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {project.location}
                    </p>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-4 left-4 group-hover:opacity-0 transition-opacity duration-200">
                    <span
                      className="text-[10px] uppercase tracking-widest px-3 py-1.5 bg-pcc-charcoal/80 text-pcc-concrete border border-pcc-graphite/50 rounded-sm"
                      style={{ fontFamily: "var(--font-label)" }}
                    >
                      {project.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-24">
              <p className="text-pcc-graphite" style={{ fontFamily: "var(--font-body)" }}>
                No projects in this category yet.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Have a project in mind? */}
      <section className="bg-pcc-charcoal texture-overlay py-20">
        <div className="container-pcc text-center">
          <p className="eyebrow mb-4">Start Your Project</p>
          <h2
            className="text-2xl sm:text-3xl font-extrabold uppercase text-pcc-white tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            HAVE A PROJECT IN MIND?
          </h2>
          <p
            className="mt-4 text-pcc-silver max-w-md mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            We offer free estimates with no pressure — just honest, expert
            advice on what your project needs.
          </p>
          <div className="mt-8">
            <Link href="/contact" className="btn btn-primary px-8 py-4">
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

