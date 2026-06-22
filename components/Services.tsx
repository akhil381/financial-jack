"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: "Corporate Tax Services",
    description:
      "C-Corp, S-Corp, and LLC tax return filing with comprehensive planning and optimization. We handle business tax compliance and year-round strategy.",
    tags: ["C-Corp & S-Corp Filing", "Business Tax Planning", "LLC Taxation"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    title: "Individual Tax Services",
    description:
      "High-income personal tax filing, self-employed contractor optimization, and year-round tax strategy for individuals and professionals.",
    tags: ["High-Income Filing", "Self-Employed Tax", "Year-Round Strategy"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
      </svg>
    ),
    title: "Sales & Use Tax (SALT)",
    description:
      "Multi-state sales tax registration, SUT compliance filing across all U.S. states, and ongoing nexus management to keep you fully compliant.",
    tags: ["Multi-State Registration", "SUT Compliance Filing", "Nexus Management"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: "Economic Nexus Analysis",
    description:
      "Comprehensive nexus study to determine exactly where your business has tax obligations. Define your sales tax liability across U.S. states and prevent costly penalties.",
    tags: ["Nexus Study", "State Tax Liability", "Penalty Prevention"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Bookkeeping Services",
    description:
      "Monthly bookkeeping, bank reconciliation, and financial statement preparation. Stay tax-ready and informed with clear, accurate financials.",
    tags: ["Monthly Bookkeeping", "Financial Statements", "Reconciliation"],
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Tax Advisory & Planning",
    description:
      "Proactive tax strategy consulting, business structure optimization, and long-term tax efficiency planning for sustained financial advantage.",
    tags: ["Tax Strategy", "Structure Optimization", "Long-Term Planning"],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-site-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold" />
            <span className="text-brand-green text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              What We Do
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Comprehensive Tax &amp; Advisory Services
          </h2>
          <p className="font-sans text-site-muted text-lg max-w-2xl mx-auto">
            From corporate compliance to strategic planning — every service
            your business needs, under one expert CPA firm.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white border border-site-gray hover:border-navy/20 rounded-xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-navy/6 flex flex-col relative overflow-hidden"
            >
              {/* Ghost number */}
              <span className="absolute top-3 right-4 font-display font-bold text-6xl text-navy/5 select-none leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

              {/* Icon */}
              <div className="w-14 h-14 bg-navy/5 group-hover:bg-navy rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 text-navy group-hover:text-white flex-shrink-0">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-navy mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-site-muted text-sm leading-relaxed mb-6 flex-1">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="text-[11px] font-sans font-medium text-brand-green bg-brand-green/8 px-2.5 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-gold font-sans font-semibold text-sm group-hover:gap-2.5 transition-all duration-200"
              >
                Get Started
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
