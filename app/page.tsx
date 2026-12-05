import { CtaBand } from "@/components/sections/cta-band";
import { FeaturedCourses } from "@/components/sections/featured-courses";
import { FeaturedSites } from "@/components/sections/featured-sites";
import { Hero } from "@/components/sections/hero";
import { WhyUs } from "@/components/sections/why-us";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <WhyUs whyUs={site.whyUs} />
      <FeaturedSites />
      <CtaBand />
    </>
  );
}
