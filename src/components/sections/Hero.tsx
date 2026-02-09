"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { ProductIcon } from "@/components/icons/MicrosoftIcons";
import { services } from "@/lib/data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0, 0, 0.2, 1] as const,
    },
  },
};

const floatingIcons = [
  { name: "power-apps", top: "10%", left: "5%", delay: 0 },
  { name: "power-automate", top: "20%", right: "8%", delay: 0.5 },
  { name: "power-bi", bottom: "30%", left: "10%", delay: 1 },
  { name: "copilot", top: "60%", right: "5%", delay: 1.5 },
];

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden accent-gradient pt-24">
      {/* Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="geometric-shape shape-circle" />
        <div className="geometric-shape shape-square" />
        <div className="geometric-shape shape-triangle" />
        <div className="geometric-shape shape-line" />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block">
        {floatingIcons.map((icon, index) => (
          <motion.div
            key={icon.name}
            className="absolute"
            style={{
              top: icon.top,
              left: icon.left,
              right: icon.right,
              bottom: icon.bottom,
            }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{
              opacity: 0.6,
              scale: 1,
              y: [0, -10, 0],
            }}
            transition={{
              opacity: { delay: icon.delay, duration: 0.5 },
              scale: { delay: icon.delay, duration: 0.5 },
              y: {
                delay: icon.delay + 0.5,
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            <ProductIcon name={icon.name} size={64} className="opacity-40" />
          </motion.div>
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border-2 border-[hsl(340,82%,75%)] text-sm font-medium tracking-wide">
              <span className="h-2 w-2 rounded-full bg-[hsl(340,82%,75%)]" />
              Microsoft Partner
            </span>
          </motion.div>

          {/* Headline - Only use gradient here */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-normal tracking-tight mb-6 leading-[1.1]"
            style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
          >
            Build Power Platform Solutions{" "}
            <span className="gradient-text italic">Worth Using</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-[hsl(340,10%,45%)] max-w-2xl mx-auto mb-10 font-light"
          >
            We create apps, automations, and dashboards that your team will actually use.
            No enterprise bloat, just solutions that work.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/contact" className="btn-primary text-lg px-8 py-4">
              Book a Conversation
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link href="/services" className="btn-secondary text-lg px-8 py-4">
              View Services
            </Link>
          </motion.div>

          {/* Service Icons Preview */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {services.slice(0, 6).map((service, idx) => (
              <motion.div
                key={service.id}
                className="card-bordered p-4 flex items-center gap-3"
                whileHover={{ scale: 1.03, borderColor: "hsl(340, 82%, 75%)" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + idx * 0.1 }}
              >
                <ProductIcon name={service.icon} size={32} />
                <span className="font-medium text-sm hidden sm:block">
                  {service.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-[hsl(220,15%,80%)] flex justify-center"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1.5 h-3 bg-[hsl(220,15%,60%)] rounded-full mt-2"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
