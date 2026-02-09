"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";

export function CTA() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden bg-[hsl(340,82%,75%)]">
      {/* Geometric decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 w-40 h-40 border-4 border-white rotate-45" />
        <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full border-4 border-white" />
        <div className="absolute top-1/2 left-1/3 w-32 h-1 bg-white" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-left lg:text-center"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white mb-6" style={{ fontFamily: "DM Serif Display, Georgia, serif" }}>
            Let's Build Something{" "}
            <span className="italic">Together</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
            Start with a free consultation. No sales pitch, just a conversation
            about what you're trying to accomplish.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[hsl(340,82%,65%)] font-semibold rounded-lg hover:bg-white/95 transition-all hover:scale-105 text-lg shadow-lg"
            >
              Start a Conversation
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[hsl(340,82%,65%)] transition-all text-lg"
            >
              See What We Do
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
