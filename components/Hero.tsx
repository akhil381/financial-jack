"use client";

import { motion } from "framer-motion";

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: "easeOut" as const },
  };
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy">
      {/* Geometric background pattern */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute top-0 right-0 w-[60%] h-full opacity-[0.04]"
          viewBox="0 0 600 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="400" cy="300" r="300" stroke="white" strokeWidth="1" />
          <circle cx="400" cy="300" r="220" stroke="white" strokeWidth="1" />
          <circle cx="400" cy="300" r="140" stroke="white" strokeWidth="1" />
          <line x1="100" y1="0" x2="600" y2="800" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="200" x2="600" y2="200" stroke="white" strokeWidth="0.5" />
          <line x1="0" y1="500" x2="600" y2="500" stroke="white" strokeWidth="0.5" />
        </svg>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            {...fadeUp(0.1)}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-gold" />
            <span className="text-gold text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              U.S. CPA &amp; Tax Advisory Firm
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            {...fadeUp(0.25)}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6"
          >
            Strategic Tax Advisory
            <br />
            <span className="text-gold">for Businesses</span>
            <br />
            and Individuals.
          </motion.h1>

          {/* Subheadline */}
          <motion.div {...fadeUp(0.4)} className="mb-10 max-w-2xl">
            <p className="font-sans text-base sm:text-lg text-white/60 leading-relaxed mb-2">
              Corporate tax &middot; Individual tax &middot; Sales tax compliance (SALT) &middot; Economic nexus analysis &middot; Bookkeeping &middot; Tax advisory.
            </p>
            <p className="font-sans text-base sm:text-lg text-white/80 font-medium">
              Precision compliance and forward-looking strategy — not just filing.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...fadeUp(0.55)}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-light text-navy font-sans font-bold text-sm px-8 py-4 rounded transition-all duration-200 hover:shadow-lg hover:shadow-gold/20"
            >
              Book Free Consultation
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white font-sans font-semibold text-sm px-8 py-4 rounded transition-all duration-200 hover:bg-white/5"
            >
              Get Free Nexus Review
            </a>
          </motion.div>

          {/* Trust stats */}
          <motion.div
            {...fadeUp(0.7)}
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {[
              { value: "4,000+", label: "Individual Returns Filed" },
              { value: "500+", label: "Corporate Returns Filed" },
              { value: "CPA + CA", label: "Certified Team" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                {i > 0 && (
                  <div className="hidden sm:block h-6 w-px bg-white/20" />
                )}
                <div>
                  <span className="text-gold font-display font-bold text-xl">
                    {stat.value}
                  </span>
                  <span className="text-white/60 font-sans text-sm ml-1.5">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-site-white to-transparent" />
    </section>
  );
}
