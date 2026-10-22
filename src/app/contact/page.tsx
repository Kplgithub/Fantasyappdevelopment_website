import { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactPageFooter from "@/components/contact/ContactPageFooter";

export const metadata: Metadata = {
  title: "Contact Us | Fantasy App Development",
  description: "Tell us about your fantasy sports app idea. Our Jaipur-based team will reply with a scope, timeline, and cost estimate for your project.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <ContactForm />
       {/* <ContactPageFooter /> */}
    </div>
  );
}
