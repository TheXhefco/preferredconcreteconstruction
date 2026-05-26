import type { Metadata } from "next";
import { Mail, ShieldCheck, Users, TrendingUp, Hammer } from "lucide-react";
import SectionHero from "@/components/shared/SectionHero";
import CTABand from "@/components/shared/CTABand";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Preferred Concrete Construction is actively hiring concrete finishers, laborers, and foremen. Join a 5-star, A+ BBB rated crew in Minnesota.",
};

const OPEN_ROLES = [
  {
    title: "Concrete Finisher",
    type: "Full-Time",
    location: "Big Lake, MN (and project sites)",
    description:
      "Experienced finisher for residential and commercial slabs, driveways, and flatwork. Must have 2+ years finishing experience.",
    requirements: [
      "2+ years concrete finishing experience",
      "Residential and/or commercial experience",
      "Reliable transportation",
      "Ability to work outdoors in all weather",
    ],
  },
  {
    title: "Concrete Laborer",
    type: "Full-Time / Seasonal",
    location: "Big Lake, MN (and project sites)",
    description:
      "General laborer to support concrete pours, forming, stripping, and site prep. Entry level welcome — we train.",
    requirements: [
      "Physical ability for heavy labor",
      "Reliable and punctual",
      "Willingness to learn",
      "Valid driver's license preferred",
    ],
  },
  {
    title: "Crew Foreman",
    type: "Full-Time",
    location: "Regional MN sites",
    description:
      "Lead a handpicked crew on residential and commercial projects. Strong communication, concrete knowledge, and leadership required.",
    requirements: [
      "5+ years concrete experience",
      "Experience leading a crew",
      "Strong communication skills",
      "Knowledge of safety regulations",
    ],
  },
];

const WHY_WORK_HERE = [
  {
    icon: ShieldCheck,
    title: "Safety-First Culture",
    body: "Every crew member goes home safe. Our safety standards aren't a checklist — they're a culture.",
  },
  {
    icon: Users,
    title: "Skilled, Handpicked Team",
    body: "We hire for character and craft. You'll work alongside experienced tradespeople who take pride in their work.",
  },
  {
    icon: TrendingUp,
    title: "Room to Grow",
    body: "From laborer to foreman to project manager — we invest in people who are ready to grow with the company.",
  },
  {
    icon: Hammer,
    title: "Steady Regional Work",
    body: "Our five-state coverage and diverse project mix means steady work year-round, from residential to commercial.",
  },
];

export default function CareersPage() {
  return (
    <>
      <SectionHero
        eyebrow="Join the Crew"
        title="WE'RE HIRING — BUILD YOUR CAREER WITH PCC."
        subtitle="Join a 25-year-old, A+ BBB rated, 5-star concrete crew in the upper Midwest. We're growing and we want people who take pride in their craft."
        image="/images/554995275_24903169439277205_534827291519975488_n.jpg"
      />

      {/* Why work here */}
      <section className="bg-pcc-fog section-pad">
        <div className="container-pcc">
          <div className="flex flex-col items-center text-center gap-4 mb-14">
            <p className="eyebrow">Why PCC</p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-charcoal tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              WHY BUILD YOUR CAREER HERE
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_WORK_HERE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col gap-4 p-7 bg-pcc-white border border-pcc-silver rounded-sm shadow-sm hover:border-pcc-red transition-colors duration-200 group"
                >
                  <div className="w-12 h-12 bg-pcc-charcoal/5 border border-pcc-silver group-hover:border-pcc-red/30 rounded-sm flex items-center justify-center transition-colors duration-200">
                    <Icon className="w-5 h-5 text-pcc-red" strokeWidth={1.5} />
                  </div>
                  <h3
                    className="text-sm font-bold uppercase tracking-wide text-pcc-charcoal"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="text-sm text-pcc-graphite leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="bg-pcc-charcoal texture-overlay section-pad">
        <div className="container-pcc">
          <div className="flex flex-col gap-4 mb-14">
            <p className="eyebrow">Now Hiring</p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              OPEN POSITIONS
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>

          <div className="flex flex-col gap-6">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.title}
                className="bg-pcc-black/50 border border-pcc-graphite/40 hover:border-pcc-red/40 rounded-sm p-8 transition-colors duration-200 group"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <h3
                      className="text-xl font-bold uppercase text-pcc-white tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span
                        className="text-[10px] uppercase tracking-widest px-2.5 py-1 bg-pcc-red/10 text-pcc-red border border-pcc-red/20 rounded-sm"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        {role.type}
                      </span>
                      <span
                        className="text-[10px] uppercase tracking-widest px-2.5 py-1 bg-pcc-graphite/40 text-pcc-concrete border border-pcc-graphite/50 rounded-sm"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        {role.location}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`mailto:${SITE.email}?subject=Application: ${role.title}`}
                    className="btn btn-primary self-start flex-shrink-0"
                  >
                    Apply Now
                  </a>
                </div>
                <p
                  className="text-sm text-pcc-silver leading-relaxed mb-5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {role.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {role.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-xs text-pcc-concrete"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <span className="text-pcc-red mt-0.5 flex-shrink-0">â–¸</span>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section className="bg-pcc-fog section-pad">
        <div className="container-pcc max-w-2xl text-center mx-auto">
          <p className="eyebrow mb-4">Ready to Apply?</p>
          <h2
            className="text-2xl sm:text-3xl font-extrabold uppercase text-pcc-charcoal tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            SEND US YOUR RESUME
          </h2>
          <p
            className="text-pcc-graphite mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Send your resume and a brief note about your experience to{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-pcc-red hover:underline font-medium"
            >
              {SITE.email}
            </a>
            . We review every application personally and follow up promptly.
          </p>
          <a
            href={`mailto:${SITE.email}?subject=Job Application — Preferred Concrete Construction`}
            className="btn btn-primary inline-flex gap-2"
          >
            <Mail className="w-4 h-4" strokeWidth={1.5} />
            Email Your Resume
          </a>
        </div>
      </section>

      <CTABand
        heading="QUESTIONS BEFORE APPLYING?"
        subheading="Call us directly — we're happy to tell you more about life at PCC."
      />
    </>
  );
}

