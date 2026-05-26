import type { Metadata } from "next";
import { MapPin, CheckCircle } from "lucide-react";
import SectionHero from "@/components/shared/SectionHero";
import CTABand from "@/components/shared/CTABand";
import { MN_COMMUNITIES, STATES_SERVED } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Preferred Concrete Construction serves Minnesota, North Dakota, South Dakota, Iowa, and Wisconsin. Core MN communities include Big Lake, Rogers, Albertville, Becker, and more.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <SectionHero
        eyebrow="Coverage"
        title="SERVING MINNESOTA & THE UPPER MIDWEST."
        subtitle="From our Big Lake headquarters, we run crews across five states — bringing the same quality to every corner of the region."
        image="/images/555976555_24903169472610535_6807119651783889727_n.jpg"
      />

      {/* States served */}
      <section className="bg-pcc-white section-pad">
        <div className="container-pcc">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Map placeholder */}
            <div className="sticky top-28">
              <div className="bg-pcc-charcoal rounded-sm border border-pcc-graphite/40 p-8 min-h-[420px] flex flex-col items-center justify-center gap-6 texture-overlay relative overflow-hidden">
                {/* Simplified US region SVG map */}
                <svg
                  viewBox="0 0 500 340"
                  className="w-full max-w-md"
                  aria-label="Five-state service area map"
                >
                  {/* Iowa */}
                  <path
                    d="M 220 200 L 300 200 L 305 250 L 215 255 Z"
                    fill="#3A3A3C"
                    stroke="#C7C9CC"
                    strokeWidth="1"
                  />
                  <text x="255" y="232" textAnchor="middle" fill="#C7C9CC" fontSize="11" fontFamily="Oswald">IA</text>

                  {/* Wisconsin */}
                  <path
                    d="M 305 120 L 355 120 L 360 200 L 305 200 Z"
                    fill="#3A3A3C"
                    stroke="#C7C9CC"
                    strokeWidth="1"
                  />
                  <text x="332" y="165" textAnchor="middle" fill="#C7C9CC" fontSize="11" fontFamily="Oswald">WI</text>

                  {/* Minnesota (highlighted) */}
                  <path
                    d="M 220 80 L 305 80 L 305 200 L 220 200 Z"
                    fill="#E8252A"
                    stroke="#B81C20"
                    strokeWidth="1.5"
                    opacity="0.85"
                  />
                  <text x="262" y="145" textAnchor="middle" fill="white" fontSize="14" fontFamily="Oswald" fontWeight="600">MN</text>

                  {/* North Dakota */}
                  <path
                    d="M 130 80 L 220 80 L 220 140 L 130 140 Z"
                    fill="#3A3A3C"
                    stroke="#C7C9CC"
                    strokeWidth="1"
                  />
                  <text x="175" y="115" textAnchor="middle" fill="#C7C9CC" fontSize="10" fontFamily="Oswald">ND</text>

                  {/* South Dakota */}
                  <path
                    d="M 130 140 L 220 140 L 220 200 L 130 200 Z"
                    fill="#3A3A3C"
                    stroke="#C7C9CC"
                    strokeWidth="1"
                  />
                  <text x="175" y="175" textAnchor="middle" fill="#C7C9CC" fontSize="10" fontFamily="Oswald">SD</text>

                  {/* HQ pin */}
                  <circle cx="275" cy="128" r="6" fill="#E8252A" />
                  <circle cx="275" cy="128" r="10" fill="none" stroke="#E8252A" strokeWidth="1.5" opacity="0.5">
                    <animate attributeName="r" from="8" to="18" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                  </circle>
                </svg>

                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-pcc-red rounded-full animate-pulse" />
                  <span
                    className="text-xs uppercase tracking-widest text-pcc-concrete font-medium"
                    style={{ fontFamily: "var(--font-label)" }}
                  >
                    HQ — Big Lake, MN
                  </span>
                </div>
              </div>
            </div>

            {/* States list */}
            <div className="flex flex-col gap-10">
              <div>
                <p className="eyebrow mb-4">Five-State Coverage</p>
                <h2
                  className="text-3xl sm:text-4xl font-extrabold uppercase text-pcc-charcoal tracking-tight leading-tight mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  WHERE WE WORK
                </h2>
                <div className="w-12 h-1 bg-pcc-red rounded-sm mb-8" />

                <div className="flex flex-col gap-3">
                  {STATES_SERVED.map((state) => (
                    <div
                      key={state.abbr}
                      className={`flex items-center gap-4 p-5 rounded-sm border transition-all duration-200 ${
                        state.primary
                          ? "bg-pcc-red/5 border-pcc-red/30"
                          : "bg-pcc-white border-pcc-silver hover:border-pcc-concrete"
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-sm flex items-center justify-center font-black text-lg flex-shrink-0 ${
                          state.primary
                            ? "bg-pcc-red text-pcc-white"
                            : "bg-pcc-charcoal text-pcc-white"
                        }`}
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {state.abbr}
                      </div>
                      <div>
                        <p
                          className="font-bold text-pcc-charcoal uppercase tracking-wide text-sm"
                          style={{ fontFamily: "var(--font-label)" }}
                        >
                          {state.name}
                        </p>
                        {state.primary && (
                          <p
                            className="text-xs text-pcc-red font-medium uppercase tracking-wider mt-0.5"
                            style={{ fontFamily: "var(--font-label)" }}
                          >
                            Primary Market
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MN Communities */}
              <div>
                <p className="eyebrow mb-4">Minnesota Communities</p>
                <h3
                  className="text-xl font-bold uppercase text-pcc-charcoal tracking-tight mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  CORE SERVICE COMMUNITIES
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {MN_COMMUNITIES.map((community) => (
                    <div
                      key={community}
                      className="flex items-center gap-2.5 text-sm text-pcc-charcoal py-2"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <MapPin className="w-3.5 h-3.5 text-pcc-red flex-shrink-0" strokeWidth={2} />
                      {community}
                    </div>
                  ))}
                  <div
                    className="flex items-center gap-2.5 text-sm text-pcc-graphite py-2 col-span-2"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-pcc-graphite flex-shrink-0" strokeWidth={2} />
                    &amp; surrounding central Minnesota communities
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="NOT IN OUR LIST? CONTACT US."
        subheading="We serve customers throughout the region. Give us a call to discuss your project location."
      />
    </>
  );
}

