import { FAQItem } from "@/types/sports";
import JsonLd from "@/components/seo/JsonLd";

// FAQPage schema for the FAQ section that is visible on the page.
export default function FaqJsonLd({ faqs }: { faqs: FAQItem[] }) {
  if (!faqs?.length) return null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return <JsonLd data={jsonLd} />;
}
