import { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactPageFooter from "@/components/contact/ContactPageFooter";

export const metadata: Metadata = {
  title: "Contact Our Fantasy Sports Scoping Engineers | FantasyApp Solutions",
  description: "Schedule a scoping call with our software development team. Get tailormade estimation sheets, live product walkthroughs, and scoping blue prints.",
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <ContactForm />
       {/* <ContactPageFooter /> */}
    </div>
  );
}
