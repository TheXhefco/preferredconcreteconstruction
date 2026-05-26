"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/lib/constants";

const featured = PORTFOLIO_ITEMS.slice(0, 6);

export default function FeaturedProjects() {
  return (
    <section className="bg-pcc-white section-pad">
      <div className="container-pcc">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">Our Work</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-pcc-charcoal tracking-tight leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              PROJECTS BUILT TO LAST
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>
          <Link
            href="/portfolio"
            className="btn btn-outline self-start sm:self-end hidden sm:flex"
          >
            View Full Portfolio
          </Link>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: i * 0.07,
                ease: "easeOut",
              }}
              className={`group relative overflow-hidden rounded-sm border border-pcc-silver cursor-pointer ${
                i === 0 ? "sm:col-span-2 lg:col-span-1 aspect-[4/3]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-pcc-black/80 via-pcc-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Label slides up */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
                <span
                  className="text-xs text-pcc-red uppercase tracking-widest font-medium block mb-1"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  {project.category} · {project.location}
                </span>
                <p
                  className="text-base font-bold text-pcc-white leading-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {project.title}
                </p>
              </div>

              {/* Category pill */}
              <div className="absolute top-4 left-4 opacity-100 group-hover:opacity-0 transition-opacity duration-200">
                <span
                  className="text-[10px] uppercase tracking-widest font-medium px-3 py-1.5 bg-pcc-charcoal/80 text-pcc-concrete border border-pcc-graphite/50 rounded-sm"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  {project.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="mt-8 text-center sm:hidden">
          <Link href="/portfolio" className="btn btn-outline w-full justify-center">
            View Full Portfolio
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </section>
  );
}

