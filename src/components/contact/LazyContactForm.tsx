"use client";

import { useEffect, useRef, useState, type ComponentProps } from "react";
import dynamic from "next/dynamic";

// The form pulls in reCAPTCHA, the phone input and framer-motion. Load that
// chunk only when the form is about to scroll into view, so it doesn't compete
// with the page's first render.
const ContactFormContent = dynamic(
  () => import("@/components/contact/ContactFormContent"),
  { ssr: false }
);

type Props = ComponentProps<typeof ContactFormContent> & {
  placeholderClassName?: string;
};

export default function LazyContactForm({
  placeholderClassName = "min-h-[420px]",
  ...props
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={show ? undefined : placeholderClassName}>
      {show && <ContactFormContent {...props} />}
    </div>
  );
}
