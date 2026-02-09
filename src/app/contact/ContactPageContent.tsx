"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { ProductIcon } from "@/components/icons/MicrosoftIcons";
import { siteConfig, services } from "@/lib/data";

const companySize = [
  "1-10 employees",
  "11-50 employees",
  "51-200 employees",
  "201-500 employees",
  "500+ employees",
];

const timeline = [
  "As soon as possible",
  "Within 1-3 months",
  "Within 3-6 months",
  "Just exploring",
];

const budget = [
  "Under $10,000",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000 - $100,000",
  "$100,000+",
  "Not sure yet",
];

export function ContactPageContent() {
  const [formState, setFormState] = useState({
    name: "",
    company: "",
    email: "",
    role: "",
    companySize: "",
    services: [] as string[],
    description: "",
    timeline: "",
    budget: "",
    gdprConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.company.trim()) newErrors.company = "Company is required";
    if (!formState.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formState.gdprConsent)
      newErrors.gdprConsent = "You must accept the privacy policy";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // In production, this would send to your backend/Google Sheets
    console.log("Form submitted:", formState);

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleServiceToggle = (serviceId: string) => {
    setFormState((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((s) => s !== serviceId)
        : [...prev.services, serviceId],
    }));
  };

  if (isSubmitted) {
    return (
      <div className="pt-24 min-h-screen accent-gradient flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="card-shadow p-12 max-w-lg mx-4 text-center bg-white"
        >
          <CheckCircleIcon className="h-16 w-16 text-[hsl(340,82%,75%)] mx-auto mb-6" />
          <h2 className="text-3xl font-normal mb-4" style={{ fontFamily: "DM Serif Display, Georgia, serif" }}>Thank You!</h2>
          <p className="text-[hsl(340,10%,45%)] mb-6 leading-relaxed">
            We&apos;ve received your message and will get back to you within 24
            hours.
          </p>
          <p className="text-sm text-[hsl(340,10%,45%)]">
            In the meantime, feel free to explore our{" "}
            <a href="/services" className="text-[hsl(340,82%,65%)] underline hover:text-[hsl(340,82%,75%)] transition-colors">
              services
            </a>{" "}
            or connect with us on{" "}
            <a
              href={siteConfig.social.linkedin}
              className="text-[hsl(340,82%,65%)] underline hover:text-[hsl(340,82%,75%)] transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            .
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 accent-gradient relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="geometric-shape shape-circle" />
          <div className="geometric-shape shape-line" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-normal mb-6 leading-tight" style={{ fontFamily: "DM Serif Display, Georgia, serif" }}>
              Let&apos;s Start a{" "}
              <span className="italic">Conversation</span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(340,10%,45%)] max-w-2xl font-light">
              Tell us what you're working on. We'll respond within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-32 pattern-bg">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-normal mb-8" style={{ fontFamily: "DM Serif Display, Georgia, serif" }}>Get in Touch</h2>

                <div className="space-y-6 mb-8">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-4 text-[hsl(340,10%,45%)] hover:text-[hsl(340,82%,65%)] transition-colors group"
                  >
                    <div className="h-12 w-12 rounded-lg bg-[hsl(340,82%,95%)] flex items-center justify-center group-hover:bg-[hsl(340,82%,75%)] transition-colors">
                      <EnvelopeIcon className="h-6 w-6 text-[hsl(340,82%,65%)] group-hover:text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-[hsl(340,10%,60%)] uppercase tracking-wide font-medium">
                        Email
                      </div>
                      <div className="font-medium text-[hsl(340,25%,15%)]">
                        {siteConfig.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center gap-4 text-[hsl(340,10%,45%)] hover:text-[hsl(340,82%,65%)] transition-colors group"
                  >
                    <div className="h-12 w-12 rounded-lg bg-[hsl(340,82%,95%)] flex items-center justify-center group-hover:bg-[hsl(340,82%,75%)] transition-colors">
                      <PhoneIcon className="h-6 w-6 text-[hsl(340,82%,65%)] group-hover:text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-[hsl(340,10%,60%)] uppercase tracking-wide font-medium">
                        Phone
                      </div>
                      <div className="font-medium text-[hsl(340,25%,15%)]">
                        {siteConfig.phone}
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-[hsl(340,82%,95%)] flex items-center justify-center">
                      <MapPinIcon className="h-6 w-6 text-[hsl(340,82%,65%)]" />
                    </div>
                    <div>
                      <div className="text-xs text-[hsl(340,10%,60%)] uppercase tracking-wide font-medium">
                        Location
                      </div>
                      <div className="font-medium text-[hsl(340,25%,15%)]">
                        Remote-first, Global
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card-bordered p-6">
                  <h3 className="font-semibold mb-3 text-[hsl(340,25%,15%)]">Office Hours</h3>
                  <p className="text-sm text-[hsl(340,10%,45%)] leading-relaxed">
                    Monday - Friday: 9:00 AM - 6:00 PM (EST)
                  </p>
                  <p className="text-sm text-[hsl(340,10%,45%)] mt-2 leading-relaxed">
                    We typically respond within 24 hours
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2"
            >
              <form onSubmit={handleSubmit} className="card-shadow p-8 bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                    >
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.name
                          ? "border-red-500"
                          : "border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)]"
                      } focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-sm font-medium mb-2"
                    >
                      Company *
                    </label>
                    <input
                      type="text"
                      id="company"
                      value={formState.company}
                      onChange={(e) =>
                        setFormState({ ...formState, company: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.company
                          ? "border-red-500"
                          : "border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)]"
                      } focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors`}
                      placeholder="Acme Inc."
                    />
                    {errors.company && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.company}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.email
                          ? "border-red-500"
                          : "border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)]"
                      } focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors`}
                      placeholder="john@acme.com"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Role */}
                  <div>
                    <label
                      htmlFor="role"
                      className="block text-sm font-medium mb-2"
                    >
                      Role
                    </label>
                    <select
                      id="role"
                      value={formState.role}
                      onChange={(e) =>
                        setFormState({ ...formState, role: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)] focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors bg-white"
                    >
                      <option value="">Select your role</option>
                      <option value="c-level">C-Level Executive</option>
                      <option value="director">Director</option>
                      <option value="manager">Manager</option>
                      <option value="developer">Developer</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Company Size */}
                  <div>
                    <label
                      htmlFor="companySize"
                      className="block text-sm font-medium mb-2"
                    >
                      Company Size
                    </label>
                    <select
                      id="companySize"
                      value={formState.companySize}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          companySize: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)] focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors bg-white"
                    >
                      <option value="">Select company size</option>
                      {companySize.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Timeline */}
                  <div>
                    <label
                      htmlFor="timeline"
                      className="block text-sm font-medium mb-2"
                    >
                      Timeline
                    </label>
                    <select
                      id="timeline"
                      value={formState.timeline}
                      onChange={(e) =>
                        setFormState({ ...formState, timeline: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)] focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors bg-white"
                    >
                      <option value="">Select timeline</option>
                      {timeline.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Services */}
                <div className="mt-6">
                  <label className="block text-sm font-medium mb-3">
                    What do you need help with?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {services.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleServiceToggle(service.id)}
                        className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                          formState.services.includes(service.id)
                            ? "border-[hsl(340,82%,75%)] bg-[hsl(340,82%,95%)]"
                            : "border-[hsl(340,82%,90%)] hover:border-[hsl(340,82%,75%)]"
                        }`}
                      >
                        <ProductIcon name={service.icon} size={24} />
                        <span className="text-sm font-medium">
                          {service.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="mt-6">
                  <label
                    htmlFor="description"
                    className="block text-sm font-medium mb-2"
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    value={formState.description}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)] focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors resize-none"
                    placeholder="Describe your project, goals, and any specific requirements..."
                    maxLength={500}
                  />
                  <p className="text-xs text-[hsl(220,10%,60%)] mt-1">
                    {formState.description.length}/500 characters
                  </p>
                </div>

                {/* Budget */}
                <div className="mt-6">
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium mb-2"
                  >
                    Budget (Optional)
                  </label>
                  <select
                    id="budget"
                    value={formState.budget}
                    onChange={(e) =>
                      setFormState({ ...formState, budget: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-[hsl(340,82%,90%)] focus:border-[hsl(340,82%,75%)] focus:outline-none focus:ring-2 focus:ring-[hsl(340,82%,75%)]/20 transition-colors bg-white"
                  >
                    <option value="">Select budget range</option>
                    {budget.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                {/* GDPR Consent */}
                <div className="mt-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formState.gdprConsent}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          gdprConsent: e.target.checked,
                        })
                      }
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-[hsl(340,82%,75%)] focus:ring-[hsl(340,82%,75%)]"
                    />
                    <span className="text-sm text-[hsl(340,10%,45%)]">
                      I agree to the{" "}
                      <a
                        href="/privacy"
                        className="text-[hsl(340,82%,65%)] underline hover:text-[hsl(340,82%,75%)] transition-colors"
                      >
                        Privacy Policy
                      </a>{" "}
                      and consent to being contacted about my inquiry. *
                    </span>
                  </label>
                  {errors.gdprConsent && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.gdprConsent}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="mt-8">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg
                          className="animate-spin h-5 w-5"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      "Send Message"
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
