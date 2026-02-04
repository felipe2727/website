"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { ProductIcon } from "@/components/icons/MicrosoftIcons";
import { services } from "@/lib/data";

export function ServicesPreview() {
  return (
    <section className="py-20 lg:py-32 gradient-bg relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Our Capabilities
          </h2>
          <p className="text-[hsl(220,10%,45%)] text-lg max-w-2xl mx-auto">
            End-to-end Microsoft Power Platform expertise to transform your business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/services#${service.id}`}>
                <div className="glass-card p-8 h-full group cursor-pointer">
                  <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    <ProductIcon name={service.icon} size={56} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-[hsl(220,90%,56%)] transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-[hsl(220,10%,45%)] mb-4">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[hsl(220,90%,56%)] font-medium text-sm group-hover:gap-2 transition-all">
                    Learn more
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link href="/services" className="btn-primary">
            View All Services
            <ArrowRightIcon className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
