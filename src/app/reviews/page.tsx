import type { Metadata } from "next";
import { Star, Award, ExternalLink } from "lucide-react";
import SectionHero from "@/components/shared/SectionHero";
import CTABand from "@/components/shared/CTABand";
import { TESTIMONIALS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Preferred Concrete Construction holds a 5.0-star rating on Google and Houzz, and an A+ rating with the BBB. Read verified customer reviews.",
};

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-pcc-star text-pcc-star" strokeWidth={0} />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <SectionHero
        eyebrow="Customer Reviews"
        title="5.0 ★ — RATED BY OUR CUSTOMERS."
        subtitle="Don't take our word for it. Here's what real customers say about working with Preferred Concrete Construction."
      />

      {/* Aggregate ratings */}
      <section className="bg-pcc-charcoal texture-overlay py-16">
        <div className="container-pcc">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                platform: "Google",
                rating: "5.0",
                reviews: "4 Reviews",
                icon: Star,
              },
              {
                platform: "Houzz",
                rating: "5.0",
                reviews: "Verified Reviews",
                icon: Star,
              },
              {
                platform: "BBB",
                rating: "A+",
                reviews: "File Opened 2005",
                icon: Award,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.platform}
                  className="bg-pcc-black/50 border border-pcc-graphite/40 rounded-sm p-8 text-center flex flex-col items-center gap-3"
                >
                  <p
                    className="text-5xl font-black text-pcc-red"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.rating}
                  </p>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-pcc-star text-pcc-star"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                  <p
                    className="text-sm font-bold uppercase tracking-widest text-pcc-white"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {item.platform}
                  </p>
                  <p
                    className="text-xs text-pcc-concrete"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.reviews}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full testimonial wall */}
      <section className="bg-pcc-fog section-pad">
        <div className="container-pcc">
          <div className="flex flex-col items-center gap-4 mb-14 text-center">
            <p className="eyebrow">Verified Reviews</p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-charcoal tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              WHAT CUSTOMERS ARE SAYING
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-pcc-white border border-pcc-silver rounded-sm p-8 flex flex-col gap-5 shadow-[0_2px_4px_rgba(0,0,0,0.06),0_8px_24px_rgba(0,0,0,0.08)] hover:border-pcc-concrete transition-colors duration-200"
              >
                <Stars count={t.rating} />
                <p
                  className="text-base text-pcc-graphite leading-relaxed flex-1"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  &ldquo;{t.summary}&rdquo;
                </p>

                {t.highlight && (
                  <span
                    className="text-[10px] uppercase tracking-widest px-3 py-1.5 bg-pcc-red/10 text-pcc-red border border-pcc-red/20 rounded-sm self-start font-medium"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    âœ" {t.highlight}
                  </span>
                )}

                <div className="flex items-end justify-between border-t border-pcc-silver pt-5">
                  <div>
                    <p
                      className="font-bold text-pcc-charcoal"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {t.name}
                    </p>
                    {t.badge && (
                      <span
                        className="text-[10px] uppercase tracking-widest text-pcc-red font-medium"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        {t.badge}
                      </span>
                    )}
                    <p
                      className="text-xs text-pcc-graphite mt-0.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {t.reviews} · {t.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-pcc-graphite" style={{ fontFamily: "var(--font-label)", letterSpacing: "0.05em" }}>
                    <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
                    via {t.source}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Leave a review CTA */}
          <div className="mt-14 text-center">
            <p
              className="text-pcc-graphite mb-6"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Had a great experience with PCC? We&apos;d love to hear about it.
            </p>
            <a
              href="https://www.google.com/maps/search/Preferred+Concrete+Construction"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline inline-flex"
            >
              Leave a Google Review
              <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

