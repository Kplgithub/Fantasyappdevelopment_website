// src/components/contact/ContactFormFields.tsx
"use client";

import { useState, useRef, ChangeEvent, FormEvent } from "react";
import { Loader2 } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

// reCAPTCHA site keys are public by design; the env variable allows a different key per environment.
const RECAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6LfFkkwtAAAAAOz1Xf7colWKlRDUHqqSe16bZtdQ";

interface ContactFormFieldsProps {
  recaptchaBadge?: "bottomleft" | "bottomright";
  onSuccess?: (name: string) => void;
  variant?: "default" | "footer";
  buttonClassName?: string;
}


export function ContactFormFields({ 
  recaptchaBadge = "bottomleft", 
  onSuccess,
  variant = "default"
}: ContactFormFieldsProps) {
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const isFooter = variant === "footer";

 const validateForm = () => {
  const tempErrors: Record<string, string> = {};

  if (!formData.name.trim()) {
    tempErrors.name = "Name is required";
  }

  if (!formData.email.trim()) {
    tempErrors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    tempErrors.email = "Invalid email address";
  }

  if (!formData.phone.trim()) {
    tempErrors.phone = "Phone number is required";
  }

  if (!formData.subject.trim()) {
    tempErrors.subject = "Subject is required";
  }

  if (!formData.message.trim()) {
    tempErrors.message = "Message is required";
  }

  setErrors(tempErrors);

  return Object.keys(tempErrors).length === 0;
};

 const handleChange = (
  e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
) => {
  const { id, name, value } = e.target;

  const field = id || name;

  setFormData((prev) => ({
    ...prev,
    [field]: value,
  }));

  if (errors[field]) {
    setErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[field];
      return newErrors;
    });
  }
};

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();

  setErrors({});

  if (!validateForm()) return;

  if (!interacted) {
    setInteracted(true);
    setIsLoading(true);
    let attempts = 0;
    const interval = setInterval(async () => {
      attempts++;
      if (recaptchaRef.current) {
        clearInterval(interval);
        try {
          await recaptchaRef.current.execute();
        } catch (error) {
          console.error(error);
          setIsLoading(false);
        }
      } else if (attempts > 30) { // 3 seconds timeout
        clearInterval(interval);
        setIsLoading(false);
        setErrors({ submit: "Verification service failed to load. Please try again." });
      }
    }, 100);
    return;
  }

  try {
    await recaptchaRef.current?.execute();
  } catch (error) {
    console.error(error);
  }
};

  const onRecaptchaChange = async (token: string | null) => {
    if (!token) return;
    
    setIsLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
   formDataToSend.append("phone", `+${formData.phone}`);
   formDataToSend.append("subject", formData.subject);
    formDataToSend.append("message", formData.message);
    formDataToSend.append("g-recaptcha-response", token);
    formDataToSend.append("pagefrom", typeof window !== "undefined" ? window.location.href : "");

    try {
      const response = await fetch("https://api.fantasyappdevelopment.com/get-form-data", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        const name = formData.name;
        setFormData({ name: "", email: "", phone: "",  subject: "",message: "" });
        recaptchaRef.current?.reset();
        if (onSuccess) {
          onSuccess(name);
        }
      } else {
        const errorData = await response.json();
        setErrors({ submit: errorData.error || "Submission failed. Try again." });
        recaptchaRef.current?.reset();
      }
    } catch (err) {
      setErrors({ submit: "Failed to submit. Check connection." });
      recaptchaRef.current?.reset();
    } finally {
      setIsLoading(false);
    }
  };

  const onRecaptchaExpired = () => {
    recaptchaRef.current?.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => setInteracted(true)}
      onMouseEnter={() => setInteracted(true)}
      onTouchStart={() => setInteracted(true)}
      className="space-y-4"
    >
      {errors.submit && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-300/30 text-xs font-semibold text-rose-600">
          {errors.submit}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className={`block font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'} mb-1.5`}>
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 transition-all duration-200 outline-none ${isFooter ? 'text-sm py-2' : ''} ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className={`block font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'} mb-1.5`}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={`w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 transition-all duration-200 outline-none ${isFooter ? 'text-sm py-2' : ''} ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
          />
          {errors.email && (
            <p className="text-xs text-red-500 mt-1">{errors.email}</p>
          )}
        </div>
      </div>
      
  <div>
  <label
    htmlFor="phone"
    className={`block font-medium text-slate-700 ${
      isFooter ? "text-xs" : "text-sm"
    } mb-1.5`}
  >
    Phone Number *
  </label>

  <PhoneInput
    country={"in"}
    enableSearch
    value={formData.phone}
    onChange={(phone) => {
      setFormData((prev) => ({
        ...prev,
        phone,
      }));
      if (errors.phone) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next.phone;
          return next;
        });
      }
    }}
    specialLabel=""
    inputProps={{ id: "phone", name: "phone" }}
    inputClass="!w-full !h-[46px] !pl-14 !rounded-lg !border !border-slate-200 focus:!border-brand-indigo"
    buttonClass="!border-slate-200 !rounded-l-lg"
    dropdownClass="!z-50"
    searchClass="!w-full"
    placeholder="Enter phone number"
  />
  {errors.phone && (
    <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
  )}
</div>

<div>
  <label
    htmlFor="subject"
    className={`block font-medium text-slate-700 ${
      isFooter ? "text-xs" : "text-sm"
    } mb-1.5`}
  >
    Select Service *
  </label>

  <select
    id="subject"
    value={formData.subject}
    onChange={handleChange}
    className={`w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white
      focus:border-brand-indigo
      focus:ring-2
      focus:ring-brand-indigo/20
      transition-all duration-200
      outline-none
      ${
        isFooter ? "text-sm py-2" : ""
      }
      ${
        errors.subject
          ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
          : ""
      }`}
  >
    <option value="">Select a Service</option>

    <option value="Cricket App Development">
      Cricket App Development
    </option>

    <option value="Football App Development">
      Football App Development
    </option>

    <option value="Basketball App Development">
      Basketball App Development
    </option>

    <option value="Hockey App Development">
      Hockey App Development
    </option>

    <option value="Baseball App Development">
      Baseball App Development
    </option>

    <option value="Kabaddi App Development">
      Kabaddi App Development
    </option>

    <option value="Fantasy Sports App Development">
      Fantasy Sports App Development
    </option>

    {/* <option value="Dream11 Clone App Development">
      Dream11 Clone App Development
    </option> */}

    <option value="Custom Sports App Development">
      Custom Sports App Development
    </option>

    <option value="Other">
      Other
    </option>
  </select>

  {errors.subject && (
    <p className="text-xs text-red-500 mt-1">
      {errors.subject}
    </p>
  )}
</div>
      <div>
        <label htmlFor="message" className={`block font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'} mb-1.5`}>
          Message *
        </label>
        <textarea
          id="message"
          rows={isFooter ? 3 : 4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          className={`w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20 transition-all duration-200 outline-none resize-y ${isFooter ? 'text-sm py-2' : ''} ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
        />
        {errors.message && (
          <p className="text-xs text-red-500 mt-1">{errors.message}</p>
        )}
      </div>
      
      {!isFooter && (
        <div className="text-xs text-slate-400 flex items-center gap-1.5">
          <span className="inline-block w-1 h-1 bg-slate-300 rounded-full" />
          We&apos;ll never share your information with third parties
        </div>
      )}
      
      {interacted && (
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={RECAPTCHA_SITE_KEY}
          onChange={onRecaptchaChange}
          onExpired={onRecaptchaExpired}
          size="invisible"
          badge={recaptchaBadge}
        />
      )}
      
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full font-semibold text-white bg-brand-indigo hover:bg-indigo-700 rounded-lg hover:shadow-lg hover:shadow-brand-indigo/25 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${isFooter ? 'py-2.5 text-sm' : 'py-3.5 text-base'}`}
      >
        {isLoading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending...
          </>
        ) : (
          isFooter ? "Send Message" : "Send Message →"
        )}
      </button>
    </form>
  );
}