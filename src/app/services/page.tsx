import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import SectionHero from "@/components/shared/SectionHero";
import CTABand from "@/components/shared/CTABand";
import { SERVICES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-service concrete and masonry — residential driveways, commercial flatwork, multi-family foundations, and masonry. Serving Minnesota and the upper Midwest.",
};

export default function ServicesPage() {
  return (
    <>
      <SectionHero
        eyebrow="What We Do"
        title="FULL-SERVICE CONCRETE & MASONRY."
        subtitle="From a homeowner's first patio to a multi-million-dollar commercial pour, we bring the same precision and craftsmanship to every job."
        image="/images/556843973_24903169532610529_8603541587227115041_n.jpg"
      />

      {/* Services alternating sections */}
      <div className="bg-pcc-white">
        {SERVICES.map((service, i) => {
          const isEven = i % 2 === 0;
          return (
            <section
              key={service.id}
              id={service.id}
              className={`section-pad ${isEven ? "bg-pcc-white" : "bg-pcc-fog"}`}
            >
              <div className="container-pcc">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`relative h-80 lg:h-[480px] rounded-sm overflow-hidden border border-pcc-silver shadow-[0_4px_8px_rgba(0,0,0,0.06),0_16px_48px_rgba(0,0,0,0.1)] ${
                      isEven ? "" : "lg:order-last"
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-6">
                    <p className="eyebrow">{service.tagline}</p>
                    <h2
                      className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-charcoal tracking-tight leading-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.title}
                    </h2>
                    <div className="w-12 h-1 bg-pcc-red rounded-sm" />
                    <p
                      className="text-base sm:text-lg text-pcc-graphite leading-relaxed"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {service.description}
                    </p>

                    {/* Bullets */}
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-pcc-charcoal"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          <CheckCircle
                            className="w-4 h-4 text-pcc-red flex-shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <Link
                        href="/contact"
                        className="btn btn-primary"
                      >
                        Request an Estimate
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Capacity statement */}
      <section className="bg-pcc-charcoal texture-overlay py-20">
        <div className="container-pcc text-center">
          <p className="eyebrow mb-4">Our Capacity</p>
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-pcc-white tracking-tight leading-tight max-w-2xl mx-auto"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            FROM A SINGLE SIDEWALK TO MULTI-MILLION-DOLLAR BUILDS — WE SCALE
            TO YOUR PROJECT.
          </h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary px-8 py-4">
              Get a Free Estimate
            </Link>
            <Link href="/portfolio" className="btn btn-ghost px-8 py-4">
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

