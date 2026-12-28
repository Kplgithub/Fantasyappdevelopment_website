// src/components/contact/ContactFormFields.tsx
"use client";

import { useState, useRef, useCallback, ChangeEvent, FormEvent } from "react";

// Default the phone country from the browser language (en-GB -> gb), else US.
const PHONE_COUNTRIES = ["us", "ae", "au", "gb", "in", "sa", "ca"];
function detectCountry(): string {
  if (typeof navigator === "undefined") return "us";
  const region = (navigator.language || "").split("-")[1]?.toLowerCase();
  return region && /^[a-z]{2}$/.test(region) ? region : "us";
}
import { Loader2 } from "lucide-react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const API_BASE = "https://api.fantasyappdevelopment.com";

interface ContactFormFieldsProps {
  recaptchaBadge?: "bottomleft" | "bottomright";
  onSuccess?: (name: string) => void;
  variant?: "default" | "footer";
  buttonClassName?: string;
}


export function ContactFormFields({ 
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
  const [phoneCountry] = useState(detectCountry);
  const [isLoading, setIsLoading] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [captcha, setCaptcha] = useState<{ question: string; token: string } | null>(null);
  const [captchaAnswer, setCaptchaAnswer] = useState("");

  // Number CAPTCHA ("4 + 7 = ?"), loaded once the visitor starts using the form.
  const loadCaptcha = useCallback(async () => {
    setCaptchaAnswer("");
    try {
      const res = await fetch(`${API_BASE}/form-captcha`, { cache: "no-store" });
      if (res.ok) setCaptcha(await res.json());
    } catch {
      setCaptcha(null);
    }
  }, []);

  const startInteraction = () => {
    if (interacted) return;
    setInteracted(true);
    loadCaptcha();
  };

  const isFooter = variant === "footer";
  const honeypotRef = useRef<HTMLInputElement>(null);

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

  // The picker always holds the dial code, so check for a full number too.
  const phoneDigits = formData.phone.replace(/\D/g, "");
  if (!phoneDigits) {
    tempErrors.phone = "Phone number is required";
  } else if (phoneDigits.length < 8 || phoneDigits.length > 15) {
    tempErrors.phone = "Enter a valid phone number";
  }

  if (!formData.subject.trim()) {
    tempErrors.subject = "Subject is required";
  }

  if (!formData.message.trim()) {
    tempErrors.message = "Message is required";
  }

  if (!captchaAnswer.trim()) {
    tempErrors.captcha = "Please answer the question";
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
  if (!captcha) {
    setErrors({ submit: "Please wait a moment and try again." });
    loadCaptcha();
    return;
  }

  setIsLoading(true);

  const formDataToSend = new FormData();
  formDataToSend.append("name", formData.name);
  formDataToSend.append("email", formData.email);
  formDataToSend.append("phone", `+${formData.phone}`);
  formDataToSend.append("subject", formData.subject);
  formDataToSend.append("message", formData.message);
  formDataToSend.append("captchaToken", captcha.token);
  formDataToSend.append("captchaAnswer", captchaAnswer.trim());
  formDataToSend.append("website", honeypotRef.current?.value || "");
  formDataToSend.append("pagefrom", typeof window !== "undefined" ? window.location.href : "");

  try {
    const response = await fetch(`${API_BASE}/get-form-data`, {
      method: "POST",
      body: formDataToSend,
    });

    if (response.ok) {
      const name = formData.name;
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      if (onSuccess) {
        onSuccess(name);
      }
    } else {
      const errorData = await response.json().catch(() => ({}));
      setErrors({
        submit: errorData.error || errorData.message || "Submission failed. Try again.",
      });
    }
  } catch (err) {
    setErrors({ submit: "Failed to submit. Check connection." });
  } finally {
    // Each question works once, so always fetch a fresh one.
    loadCaptcha();
    setIsLoading(false);
  }
};

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={startInteraction}
      onMouseEnter={startInteraction}
      onTouchStart={startInteraction}
      className="space-y-4"
    >
      {/* Hidden from people; bots that fill every field get dropped. */}
      <input
        type="text"
        ref={honeypotRef}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      {errors.submit && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-300/30 text-xs font-semibold text-rose-600">
          {errors.submit}
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className={`block font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'} mb-1.5`}>
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full px-4 py-2.5 rounded-xl border border-[#DDDCD6] bg-white focus:border-ink focus:ring-2 focus:ring-ink/10 transition-all duration-200 outline-none ${isFooter ? 'text-sm py-2' : ''} ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
          />
          {errors.name && (
            <p className="text-xs text-red-500 mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <label className={`block font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'} mb-1.5`}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className={`w-full px-4 py-2.5 rounded-xl border border-[#DDDCD6] bg-white focus:border-ink focus:ring-2 focus:ring-ink/10 transition-all duration-200 outline-none ${isFooter ? 'text-sm py-2' : ''} ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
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
    Phone Number
  </label>

  <div className="phone-field">
  <PhoneInput
    country={phoneCountry}
    preferredCountries={PHONE_COUNTRIES}
    enableSearch
    disableSearchIcon
    countryCodeEditable={false}
    searchPlaceholder="Search country or code, e.g. India or +91"
    searchNotFound="No country found"
    value={formData.phone}
    onChange={(phone) =>
      setFormData((prev) => ({
        ...prev,
        phone,
      }))
    }
    inputProps={{ id: "phone", name: "phone", autoComplete: "tel", "aria-label": "Phone number with country code" }}
    placeholder="Phone number"
  />
  </div>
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
    className={`w-full px-4 py-2.5 rounded-xl border border-[#DDDCD6] bg-white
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
        <label className={`block font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'} mb-1.5`}>
          Message *
        </label>
        <textarea
          id="message"
          rows={isFooter ? 3 : 4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your project..."
          className={`w-full px-4 py-2.5 rounded-xl border border-[#DDDCD6] bg-white focus:border-ink focus:ring-2 focus:ring-ink/10 transition-all duration-200 outline-none resize-y ${isFooter ? 'text-sm py-2' : ''} ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
        />
        {errors.message && (
          <p className="text-xs text-red-500 mt-1">{errors.message}</p>
        )}
      </div>
      
      {!isFooter && (
        <div className="text-xs text-slate-400 flex items-center gap-1.5">
          <span className="inline-block w-1 h-1 bg-slate-300 rounded-full" />
          We'll never share your information with third parties
        </div>
      )}
      
      <div>
        <label
          htmlFor={isFooter ? "captcha-footer" : "captcha"}
          className={`flex items-center gap-2 font-medium text-slate-700 ${isFooter ? 'text-xs' : 'text-sm'}`}
        >
          <span>Quick check:</span>
          <span className="font-semibold text-ink whitespace-nowrap">
            {captcha ? captcha.question.replace(/\s*=\s*\?\s*$/, "") : "… + …"} =
          </span>
          <input
            id={isFooter ? "captcha-footer" : "captcha"}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={3}
            value={captchaAnswer}
            onChange={(e) => {
              setCaptchaAnswer(e.target.value.replace(/\D/g, ""));
              if (errors.captcha) setErrors((prev) => ({ ...prev, captcha: "" }));
            }}
            placeholder="?"
            aria-label="Answer to the sum"
            className={`w-16 px-2 py-1.5 text-center rounded-lg border border-[#DDDCD6] bg-white font-semibold text-ink focus:border-ink focus:ring-2 focus:ring-ink/10 transition-all duration-200 outline-none ${errors.captcha ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''}`}
          />
        </label>
        {errors.captcha && (
          <p className="text-xs text-red-500 mt-1">{errors.captcha}</p>
        )}
      </div>
      
      <button
        type="submit"
        disabled={isLoading}
        className={`w-full font-semibold text-white bg-ink hover:bg-accent rounded-full transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${isFooter ? 'py-2.5 text-sm' : 'py-3.5 text-base'}`}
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