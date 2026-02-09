"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 pattern-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-normal mb-4" style={{ fontFamily: "DM Serif Display, Georgia, serif" }}>
            Client Stories
          </h2>
          <p className="text-[hsl(340,10%,45%)] text-lg font-light">
            In their own words
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="card-shadow p-8 hover:shadow-lg transition-shadow"
            >
              {/* Quote Icon */}
              <svg
                className="h-10 w-10 text-[hsl(340,82%,75%)] opacity-40 mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <blockquote className="text-lg mb-8 leading-relaxed font-light italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 pt-6 border-t border-[hsl(340,82%,90%)]">
                <div className="h-12 w-12 rounded-full bg-[hsl(340,82%,75%)] flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">
                    {testimonial.author.split(" ").map(n => n[0]).join("")}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-[hsl(340,25%,15%)]">{testimonial.author}</div>
                  <div className="text-sm text-[hsl(340,10%,45%)]">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
