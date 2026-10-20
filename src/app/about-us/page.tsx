import { Metadata } from "next";
import { buildPageMetadata } from "@/utils/seo";
import { getApiBase } from "@/utils/api";
import AboutClient, { type Testimonial } from "./AboutClient";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Fantasy Sports App Development Company",
  description:
    "Meet Fantasy App Development, a Jaipur-based team building custom and white-label fantasy sports apps, websites and platforms for businesses worldwide.",
  path: "/about-us",
});

export const dynamic = "force-dynamic";

export default async function AboutUsPage() {
  let testimonials: Testimonial[] = [];

  try {
    const response = await fetch(`${getApiBase()}/testimonials`, {
      cache: "no-store",
    });
    if (response.ok) {
      const resJson = await response.json();
      if ((resJson.status || resJson.success) && Array.isArray(resJson.data)) {
        testimonials = resJson.data;
      }
    }
  } catch (error) {
    console.error("Error fetching testimonials on about page:", error);
  }

  return <AboutClient initialTestimonials={testimonials} />;
}
