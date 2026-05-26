import type { Metadata } from "next";
import Image from "next/image";
import SectionHero from "@/components/shared/SectionHero";
import CTABand from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Founded in 2000, Preferred Concrete Construction has grown into one of Minnesota's leading concrete and masonry contractors with 100+ years combined experience.",
};

const TIMELINE = [
  {
    year: "2000",
    event: "Founded",
    detail:
      "Preferred Concrete Construction, Inc. incorporated in Big Lake, MN on March 30th.",
  },
  {
    year: "2005",
    event: "BBB Accredited",
    detail:
      "Earned BBB accreditation with an A+ rating — a standard we've maintained for 20+ years.",
  },
  {
    year: "2010",
    event: "Regional Expansion",
    detail:
      "Expanded service area to include ND, SD, IA, and WI — becoming a five-state contractor.",
  },
  {
    year: "2015",
    event: "Commercial Growth",
    detail:
      "Secured partnerships with leading Midwest general contractors for multi-million-dollar pours.",
  },
  {
    year: "2020",
    event: "20-Year Milestone",
    detail:
      "Celebrated two decades of on-time, on-budget delivery across residential and commercial projects.",
  },
  {
    year: "2025",
    event: "25+ Years Strong",
    detail:
      "Still locally owned, still handpicking every crew member, still earning 5-star reviews.",
  },
];

const VALUES = [
  {
    icon: "ðŸ›¡ï¸",
    title: "Safety First",
    body: "Every job site operates under strict safety protocols. Our crew's wellbeing and yours is always the top priority.",
  },
  {
    icon: "âš™ï¸",
    title: "Quality Craftsmanship",
    body: "We bring 100+ years of combined experience to every pour — big or small. No shortcuts. No compromises.",
  },
  {
    icon: "ðŸ¤",
    title: "Customer Satisfaction",
    body: "Complete satisfaction drives every decision we make, from the first estimate to the final walk-through.",
  },
];

export default function AboutPage() {
  return (
    <>
      <SectionHero
        eyebrow="Our Story"
        title="BUILT ON 25 YEARS OF SOLID WORK."
        subtitle="From a single Big Lake crew to one of Minnesota's leading concrete contractors — here's how we got here."
        image="/images/556843973_24903169532610529_8603541587227115041_n.jpg"
      />

      {/* Founding narrative */}
      <section className="bg-pcc-white section-pad">
        <div className="container-pcc">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-96 lg:h-[500px] rounded-sm overflow-hidden border border-pcc-silver">
              <Image
                src="/images/555822813_24903169405943875_548039853006474025_n.jpg"
                alt="PCC crew at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col gap-6">
              <p className="eyebrow">Founded 2000</p>
              <h2
                className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-charcoal tracking-tight leading-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                FROM A LOCAL CREW TO MINNESOTA&apos;S LEADING CONTRACTOR
              </h2>
              <div className="w-12 h-1 bg-pcc-red rounded-sm" />
              <div
                className="flex flex-col gap-4 text-pcc-graphite leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <p>
                  Preferred Concrete Construction, Inc. was incorporated on
                  March 30, 2000 — born from a simple belief: that concrete work
                  done right, on time, and on budget should be the standard, not
                  the exception.
                </p>
                <p>
                  Under the leadership of President Jerry Kiffmeyer and General
                  Manager Boaz Erickson, the company has grown into one of the
                  most trusted concrete and masonry contractors in the upper
                  Midwest, running multiple projects simultaneously while
                  maintaining the quality standards of a single-crew shop.
                </p>
                <p>
                  With more than 100 years of combined experience across our
                  team — from estimators and engineers to on-site supervisors and
                  master finishers — we bring the same level of care to a
                  homeowner&apos;s driveway as we do to a multi-million-dollar
                  commercial pour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-pcc-charcoal texture-overlay section-pad">
        <div className="container-pcc">
          <div className="text-center flex flex-col items-center gap-4 mb-16">
            <p className="eyebrow">Our Journey</p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              25 YEARS IN THE MAKING
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-pcc-graphite/60" />

            <div className="flex flex-col gap-8">
              {TIMELINE.map((item, i) => (
                <div
                  key={item.year}
                  className={`flex items-start gap-8 relative pl-12 lg:pl-0 ${
                    i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Node */}
                  <div className="absolute left-[11px] lg:left-1/2 lg:-translate-x-1/2 w-6 h-6 bg-pcc-red rounded-full border-4 border-pcc-charcoal flex items-center justify-center z-10" />

                  {/* Content */}
                  <div
                    className={`bg-pcc-black/60 border border-pcc-graphite/40 rounded-sm p-6 flex flex-col gap-2 lg:w-[calc(50%-2.5rem)] ${
                      i % 2 === 0 ? "lg:text-right lg:mr-[calc(50%+2.5rem)]" : "lg:ml-[calc(50%+2.5rem)]"
                    }`}
                  >
                    <span
                      className="text-pcc-red text-lg font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.year}
                    </span>
                    <h3
                      className="text-sm font-bold uppercase tracking-wider text-pcc-white"
                      style={{ fontFamily: "var(--font-label)" }}
                    >
                      {item.event}
                    </h3>
                    <p
                      className="text-sm text-pcc-concrete"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-pcc-fog section-pad">
        <div className="container-pcc">
          <div className="flex flex-col items-center gap-4 mb-14 text-center">
            <p className="eyebrow">Leadership</p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-charcoal tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              THE PEOPLE BEHIND THE POURS
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {[
              {
                name: "Jerry Kiffmeyer",
                title: "President",
                bio: "Leads company strategy and client relationships with over two decades of concrete industry expertise.",
              },
              {
                name: "Boaz Erickson",
                title: "General Manager",
                bio: "Oversees daily operations, project management, and coordinates PCC's multi-crew regional work.",
              },
            ].map((leader) => (
              <div
                key={leader.name}
                className="bg-pcc-white border border-pcc-silver rounded-sm p-8 flex flex-col gap-4 shadow-sm hover:border-pcc-concrete transition-colors duration-200"
              >
                <div className="w-16 h-16 bg-pcc-charcoal rounded-sm flex items-center justify-center">
                  <span
                    className="text-2xl font-black text-pcc-white"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {leader.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-lg font-bold text-pcc-charcoal"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {leader.name}
                  </h3>
                  <p
                    className="text-sm text-pcc-red font-medium uppercase tracking-widest mt-0.5"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    {leader.title}
                  </p>
                </div>
                <p
                  className="text-sm text-pcc-graphite leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-pcc-black texture-overlay section-pad">
        <div className="container-pcc">
          <div className="text-center flex flex-col items-center gap-4 mb-14">
            <p className="eyebrow">Our Values</p>
            <h2
              className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-white tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              WHAT WE STAND FOR
            </h2>
            <div className="w-12 h-1 bg-pcc-red rounded-sm" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="flex flex-col gap-4 p-8 border border-pcc-graphite/40 rounded-sm hover:border-pcc-red/50 transition-colors duration-200"
              >
                <h3
                  className="text-sm font-bold uppercase tracking-widest text-pcc-white"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  {v.title}
                </h3>
                <p
                  className="text-sm text-pcc-concrete leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {v.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility band */}
      <section className="bg-pcc-charcoal py-10">
        <div className="container-pcc">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-x divide-pcc-graphite/30">
            {[
              { num: "A+", label: "BBB Rating" },
              { num: "5.0★", label: "Google & Houzz" },
              { num: "100+", label: "Years Combined" },
              { num: "25+", label: "Years in Business" },
            ].map((item) => (
              <div
                key={item.label}
                className="text-center px-6 py-4"
              >
                <p
                  className="text-2xl sm:text-3xl font-black text-pcc-red"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.num}
                </p>
                <p
                  className="text-xs uppercase tracking-widest text-pcc-concrete mt-1 font-medium"
                  style={{ fontFamily: "var(--font-label)" }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}

