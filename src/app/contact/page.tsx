import { Metadata } from "next";
import { buildPageMetadata } from "@/utils/seo";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Get a Fantasy Sports App Quote",
  description: "Talk to our fantasy sports app developers. Share your idea and get a tailor-made estimate, a live product demo, and a project roadmap.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <ContactForm />
    </div>
  );
}
