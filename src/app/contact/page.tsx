"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle, ExternalLink } from "lucide-react";
import SectionHero from "@/components/shared/SectionHero";
import { SITE } from "@/lib/constants";

const PROJECT_TYPES = [
  "Residential",
  "Commercial",
  "Multi-Family",
  "Masonry",
  "Other",
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  details: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  location: "",
  details: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — replace with real API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const inputBase =
    "w-full px-4 py-3.5 bg-pcc-fog border border-pcc-silver text-pcc-charcoal text-sm placeholder:text-pcc-graphite/60 rounded-none focus:outline-none focus:border-pcc-red focus:ring-1 focus:ring-pcc-red/30 transition-all duration-200";

  return (
    <>
      <SectionHero
        eyebrow="Free Estimates"
        title="REQUEST A FREE ESTIMATE."
        subtitle="No pressure. No commitment. Just honest, expert advice on your concrete project."
      />

      <section className="bg-pcc-white section-pad">
        <div className="container-pcc">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
            {/* Form — 3/5 */}
            <div className="lg:col-span-3">
              <div className="flex flex-col gap-4 mb-10">
                <p className="eyebrow">Get in Touch</p>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold uppercase text-pcc-charcoal tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  TELL US ABOUT YOUR PROJECT
                </h2>
                <div className="w-12 h-1 bg-pcc-red rounded-sm" />
              </div>

              {submitted ? (
                <div className="flex flex-col items-center text-center gap-5 py-16 border border-pcc-silver rounded-sm bg-pcc-fog">
                  <CheckCircle className="w-14 h-14 text-pcc-success" strokeWidth={1.5} />
                  <div>
                    <h3
                      className="text-xl font-bold uppercase text-pcc-charcoal mb-2"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      Request Received!
                    </h3>
                    <p
                      className="text-sm text-pcc-graphite max-w-sm"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      Thank you, {form.name}. We&apos;ll review your project details
                      and get back to you within 1 business day.
                    </p>
                  </div>
                  <button
                    onClick={() => { setForm(initialForm); setSubmitted(false); }}
                    className="btn btn-outline"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-5">
                  {/* Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-xs uppercase tracking-widest text-pcc-charcoal font-medium"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        className={inputBase}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-xs uppercase tracking-widest text-pcc-charcoal font-medium"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="(___) ___-____"
                        required
                        className={inputBase}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-xs uppercase tracking-widest text-pcc-charcoal font-medium"
                      style={{ fontFamily: "var(--font-label)" }}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className={inputBase}
                    />
                  </div>

                  {/* Project type */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-xs uppercase tracking-widest text-pcc-charcoal font-medium"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        Project Type *
                      </label>
                      <select
                        name="projectType"
                        value={form.projectType}
                        onChange={handleChange}
                        required
                        className={`${inputBase} cursor-pointer`}
                      >
                        <option value="" disabled>
                          Select a type...
                        </option>
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label
                        className="text-xs uppercase tracking-widest text-pcc-charcoal font-medium"
                        style={{ fontFamily: "var(--font-label)" }}
                      >
                        Project Location
                      </label>
                      <input
                        type="text"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="City, MN"
                        className={inputBase}
                      />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-xs uppercase tracking-widest text-pcc-charcoal font-medium"
                      style={{ fontFamily: "var(--font-label)" }}
                    >
                      Project Details
                    </label>
                    <textarea
                      name="details"
                      value={form.details}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe your project — size, timeline, specific requirements..."
                      className={`${inputBase} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    onClick={handleSubmit}
                    disabled={loading || !form.name || !form.email || !form.phone || !form.projectType}
                    className="btn btn-primary justify-center py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending..." : "Request My Free Estimate"}
                  </button>

                  <p
                    className="text-xs text-pcc-graphite text-center"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    We respond within 1 business day · Mon—Fri, 8 AM—5 PM
                  </p>
                </div>
              )}
            </div>

            {/* Contact details — 2/5 */}
            <div className="lg:col-span-2 flex flex-col gap-8">
              <div>
                <p className="eyebrow mb-4">Contact Info</p>
                <h3
                  className="text-xl font-bold uppercase text-pcc-charcoal tracking-tight mb-6"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  REACH US DIRECTLY
                </h3>
              </div>

              <address className="not-italic flex flex-col gap-5" style={{ fontFamily: "var(--font-body)" }}>
                <a
                  href={`tel:${SITE.phone.replace(/[^0-9]/g, "")}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-pcc-charcoal rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-pcc-red transition-colors duration-200">
                    <Phone className="w-4 h-4 text-pcc-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-pcc-graphite font-medium mb-0.5" style={{ fontFamily: "var(--font-label)" }}>Local</p>
                    <p className="text-base font-medium text-pcc-charcoal group-hover:text-pcc-red transition-colors duration-200">{SITE.phone}</p>
                  </div>
                </a>

                <a
                  href={`tel:${SITE.phoneTollFree.replace(/[^0-9]/g, "")}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-pcc-silver/60 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-pcc-red transition-colors duration-200">
                    <Phone className="w-4 h-4 text-pcc-charcoal group-hover:text-white transition-colors duration-200" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-pcc-graphite font-medium mb-0.5" style={{ fontFamily: "var(--font-label)" }}>Toll-Free</p>
                    <p className="text-base font-medium text-pcc-charcoal group-hover:text-pcc-red transition-colors duration-200">{SITE.phoneTollFree}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 bg-pcc-charcoal rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-pcc-red transition-colors duration-200">
                    <Mail className="w-4 h-4 text-pcc-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-pcc-graphite font-medium mb-0.5" style={{ fontFamily: "var(--font-label)" }}>Email</p>
                    <p className="text-sm font-medium text-pcc-charcoal group-hover:text-pcc-red transition-colors duration-200 break-all">{SITE.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pcc-silver/60 rounded-sm flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-pcc-charcoal" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-pcc-graphite font-medium mb-0.5" style={{ fontFamily: "var(--font-label)" }}>Office</p>
                    <p className="text-sm text-pcc-charcoal">{SITE.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-pcc-silver/60 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-pcc-charcoal" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-pcc-graphite font-medium mb-0.5" style={{ fontFamily: "var(--font-label)" }}>Hours</p>
                    <p className="text-sm text-pcc-charcoal">Mon—Fri: 8:00 AM — 5:00 PM</p>
                    <p className="text-sm text-pcc-graphite">Closed Sat & Sun</p>
                  </div>
                </div>
              </address>

              {/* Social */}
              <div className="flex gap-4 pt-4 border-t border-pcc-silver">
                <a
                  href={SITE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-pcc-graphite hover:text-pcc-red transition-colors duration-200"
                  style={{ fontFamily: "var(--font-label)", letterSpacing: "0.05em", textTransform: "uppercase" }}
                >
                  <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                  Facebook
                </a>
                <a
                  href={SITE.houzz}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-pcc-graphite hover:text-pcc-red transition-colors duration-200"
                  style={{ fontFamily: "var(--font-label)", letterSpacing: "0.05em", textTransform: "uppercase" }}
                >
                  <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                  Houzz
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

