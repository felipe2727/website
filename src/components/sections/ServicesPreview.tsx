"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { ProductIcon } from "@/components/icons/MicrosoftIcons";
import { services } from "@/lib/data";

export function ServicesPreview() {
  // Mix card styles for variety
  const cardStyles = ["card-bordered", "card-shadow", "card-bordered"];

  return (
    <section className="py-20 lg:py-32 pattern-bg relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-normal mb-4" style={{ fontFamily: "DM Serif Display, Georgia, serif" }}>
            What We Build
          </h2>
          <p className="text-[hsl(340,10%,45%)] text-lg max-w-2xl font-light">
            Six core capabilities. One integrated platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Link href={`/services#${service.id}`}>
                <div className={`${cardStyles[index % 3]} p-8 h-full group cursor-pointer`}>
                  <div className="mb-6 transition-transform duration-300 group-hover:translate-x-2">
                    <ProductIcon name={service.icon} size={48} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 transition-colors group-hover:text-[hsl(340,82%,75%)]">
                    {service.name}
                  </h3>
                  <p className="text-[hsl(340,10%,45%)] mb-4 leading-relaxed">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-2 text-[hsl(340,82%,75%)] font-medium text-sm transition-gap group-hover:gap-3">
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
