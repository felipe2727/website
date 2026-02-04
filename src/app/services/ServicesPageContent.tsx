"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@heroicons/react/24/outline";
import { ProductIcon } from "@/components/icons/MicrosoftIcons";
import { services } from "@/lib/data";

const ecosystemBenefits = [
  {
    title: "Native Integration",
    description: "Seamless connectivity across all Microsoft 365 apps",
  },
  {
    title: "Enterprise Security",
    description: "Built-in compliance and data protection",
  },
  {
    title: "Scalability",
    description: "From small teams to global enterprises",
  },
  {
    title: "Low-Code + Pro-Code",
    description: "Citizen developers and IT working together",
  },
  {
    title: "Azure Foundation",
    description: "Cloud infrastructure you can trust",
  },
  {
    title: "AI Readiness",
    description: "Copilot integration throughout the platform",
  },
];

export function ServicesPageContent() {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 gradient-bg relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(220,10%,45%)] max-w-3xl mx-auto">
              End-to-end Power Platform expertise. From strategy to deployment,
              we deliver solutions that transform how you work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <ProductIcon name={service.icon} size={64} />
                    <h2 className="text-3xl sm:text-4xl font-bold">
                      {service.name}
                    </h2>
                  </div>
                  <p className="text-lg text-[hsl(220,10%,45%)] mb-8">
                    {service.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
                    {/* Use Cases */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Use Cases</h3>
                      <ul className="space-y-2">
                        {service.useCases.map((useCase, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-[hsl(220,10%,45%)]"
                          >
                            <CheckIcon
                              className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"
                            />
                            {useCase}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Outcomes */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4">
                        Business Outcomes
                      </h3>
                      <ul className="space-y-2">
                        {service.outcomes.map((outcome, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-[hsl(220,10%,45%)]"
                          >
                            <CheckIcon
                              className="h-5 w-5 text-[hsl(220,90%,56%)] flex-shrink-0 mt-0.5"
                            />
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link href="/contact" className="btn-primary">
                    Get Started with {service.name}
                    <ArrowRightIcon className="h-5 w-5" />
                  </Link>
                </div>

                {/* Visual */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div
                    className="glass-card p-8 lg:p-12 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${service.color}15, ${service.color}05)`,
                    }}
                  >
                    <div className="absolute top-4 right-4 opacity-20">
                      <ProductIcon name={service.icon} size={120} />
                    </div>
                    <div className="relative">
                      <div className="text-6xl lg:text-8xl font-bold opacity-10 mb-4">
                        0{index + 1}
                      </div>
                      <div
                        className="text-2xl lg:text-3xl font-bold mb-2"
                        style={{ color: service.color }}
                      >
                        {service.name}
                      </div>
                      <div className="text-lg text-[hsl(220,10%,45%)]">
                        {service.shortDescription}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-20 lg:py-32 bg-[hsl(220,15%,97%)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The Power Platform Ecosystem
            </h2>
            <p className="text-[hsl(220,10%,45%)] text-lg max-w-2xl mx-auto">
              Why Microsoft Power Platform is the foundation for digital
              transformation
            </p>
          </motion.div>

          {/* Integration Flow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center items-center gap-4 mb-16"
          >
            {services.map((service, index) => (
              <div key={service.id} className="flex items-center gap-4">
                <div className="glass-card p-4">
                  <ProductIcon name={service.icon} size={40} />
                </div>
                {index < services.length - 1 && (
                  <ArrowRightIcon className="h-5 w-5 text-[hsl(220,15%,70%)] hidden sm:block" />
                )}
              </div>
            ))}
          </motion.div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ecosystemBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-[hsl(220,10%,45%)]">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[hsl(220,90%,56%)] to-[hsl(280,70%,50%)]" />
        <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/80 mb-10">
              Book a free consultation to discuss your Power Platform needs
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[hsl(220,90%,56%)] font-semibold rounded-xl hover:bg-white/90 transition-colors text-lg"
            >
              Book a Free Consultation
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
