"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function CountUp({
  to,
  suffix = "",
  prefix = "",
  duration = 2,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration, ease: "easeOut" });
    return controls.stop;
  }, [inView, count, to, duration]);

  return (
    <span ref={ref}>
      {prefix}
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 4000,
    suffix: "+",
    label: "Individual Tax Returns Filed",
    sub: "Across the U.S.",
  },
  {
    value: 500,
    suffix: "+",
    label: "Corporate Tax Returns Filed",
    sub: "C-Corp, S-Corp, LLC",
  },
  {
    value: 4,
    suffix: "",
    label: "Office Locations",
    sub: "NY · DE · Canada · India",
  },
  {
    value: 6,
    suffix: "",
    label: "Core Service Areas",
    sub: "Full-spectrum tax advisory",
  },
];

const credentials = [
  { label: "U.S. Certified Public Accountants (CPA)" },
  { label: "Indian Chartered Accountants (CA)" },
  { label: "Multi-State SALT Specialists" },
  { label: "Economic Nexus Analysts" },
];

export default function ProofStats() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold" />
            <span className="text-brand-green text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              Track Record
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Trusted by Businesses and Individuals
            <br />
            <span className="text-gold">Across the U.S.</span>
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-site-gray rounded-2xl overflow-hidden mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white p-8 sm:p-10 text-center"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-navy mb-2">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="font-sans font-semibold text-site-text text-sm mb-1">
                {stat.label}
              </div>
              <div className="font-sans text-site-muted text-xs">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Credentials + Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Credentials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-navy mb-6">
              Our Credentials
            </h3>
            <div className="space-y-3">
              {credentials.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-brand-green rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-sans text-site-text text-sm">{c.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Offices */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl font-bold text-navy mb-6">
              Our Offices
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { city: "New York, NY", country: "United States" },
                { city: "Wilmington, DE", country: "United States" },
                { city: "Toronto", country: "Canada" },
                { city: "Mumbai", country: "India" },
              ].map((office, i) => (
                <div
                  key={i}
                  className="p-4 border border-site-gray rounded-lg bg-site-white"
                >
                  <div className="font-sans font-semibold text-navy text-sm">
                    {office.city}
                  </div>
                  <div className="font-sans text-site-muted text-xs mt-0.5">
                    {office.country}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
