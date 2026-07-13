import { useState, useRef } from "react";
import ReCAPTCHA from "react-google-recaptcha";

export function useContactForm(onSuccess?: (name: string) => void) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [phoneCode, setPhoneCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = "Full name is required";
    if (!email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!country) tempErrors.country = "Country selection is required";
    if (!phoneNumber.trim()) tempErrors.number = "Phone number is required";
    if (!subject.trim()) tempErrors.subject = "Subject is required";
    if (!message.trim()) tempErrors.message = "Message is required";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const submitForm = async (recaptchaToken: string) => {
    try {
      const response = await fetch(
        "https://api.fantasyappdevelopment.com/get-form-data",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            country,
            number: `${phoneCode} ${phoneNumber.trim()}`,
            subject,
            message,
            "g-recaptcha-response": recaptchaToken,
            pagefrom:
              typeof window !== "undefined"
                ? window.location.href
                : "https://fantasyappdevelopment.com/contact",
          }),
        }
      );

      if (response.ok) {
        setIsSuccess(true);
        onSuccess?.(name);
      } else {
        const errorData = await response.json();
        setErrors({
          submit:
            errorData.error || "Form submission failed. Please try again.",
        });
      }
    } catch {
      setErrors({
        submit: "Failed to submit. Please check your network connection.",
      });
    } finally {
      setIsSubmitting(false);
      recaptchaRef.current?.reset();
    }
  };

  const onRecaptchaChange = (token: string | null) => {
    if (token) {
      submitForm(token);
    } else {
      setErrors({ submit: "CAPTCHA expired. Please try again." });
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      recaptchaRef.current?.execute();
    } catch {
      setErrors({ submit: "CAPTCHA verification failed. Please try again." });
      setIsSubmitting(false);
      recaptchaRef.current?.reset();
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setName("");
    setEmail("");
    setCountry("");
    setPhoneCode("+1");
    setPhoneNumber("");
    setSubject("General Inquiry");
    setMessage("");
    setErrors({});
    recaptchaRef.current?.reset();
  };

  return {
    name, setName,
    email, setEmail,
    country, setCountry,
    phoneCode, setPhoneCode,
    phoneNumber, setPhoneNumber,
    subject, setSubject,
    message, setMessage,
    isSubmitting,
    isSuccess,
    errors, setErrors,
    recaptchaRef,
    handleSubmit,
    onRecaptchaChange,
    resetForm,
  };
}