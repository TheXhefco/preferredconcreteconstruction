import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ServicesPreview from "@/components/home/ServicesPreview";
import AboutStrip from "@/components/home/AboutStrip";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import WhyPCC from "@/components/home/WhyPCC";
import Testimonials from "@/components/home/Testimonials";
import CTABand from "@/components/shared/CTABand";
import Marquee from "@/components/shared/Marquee";
import { MARQUEE_TAGS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Preferred Concrete Construction | Poured to Perfection Since 2000",
  description:
    "Full-service concrete and masonry contractor in Big Lake, MN. Residential, commercial, multi-family, and masonry. A+ BBB. 5.0★. Serving MN, ND, SD, IA & WI.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <div className="bg-pcc-charcoal border-y border-pcc-graphite/30 py-4 overflow-hidden">
        <Marquee items={MARQUEE_TAGS} />
      </div>
      <ServicesPreview />
      <AboutStrip />
      <FeaturedProjects />
      <WhyPCC />
      <Testimonials />
      <CTABand />
    </>
  );
}

