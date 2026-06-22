"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Financial Jack identified nexus exposure across multiple states we weren't even aware of. Their remediation plan protected us from significant penalties. The level of expertise is genuinely institutional.",
    name: "CEO, E-Commerce Company",
    location: "New York, NY",
    tag: "Economic Nexus",
  },
  {
    quote:
      "We've worked with several CPA firms over the years. Financial Jack is the only one that approaches tax as strategy, not just compliance. The SALT expertise alone has been worth every dollar.",
    name: "Founder, SaaS Business",
    location: "Austin, TX",
    tag: "SALT Compliance",
  },
  {
    quote:
      "As a business owner with complex cross-border operations, I needed a firm that understood nuance. Financial Jack's team is precise, responsive, and genuinely advisory — not just transactional.",
    name: "Director, Import/Export Firm",
    location: "Toronto, Canada",
    tag: "Corporate Tax",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-site-gray py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-gold" />
            <span className="text-brand-green text-xs font-sans font-semibold uppercase tracking-[0.2em]">
              Client Experiences
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy">
            Trusted by Businesses
            <br />
            <span className="text-gold">Across the U.S.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-xl p-8 flex flex-col border border-site-gray/60 shadow-sm"
            >
              {/* Quote mark */}
              <div className="text-gold font-display text-5xl leading-none mb-4 select-none">
                &ldquo;
              </div>

              <p className="font-sans text-site-text text-sm leading-relaxed flex-1 mb-6">
                {t.quote}
              </p>

              <div className="border-t border-site-gray pt-5 flex items-center justify-between">
                <div>
                  <div className="font-sans font-semibold text-navy text-sm">
                    {t.name}
                  </div>
                  <div className="font-sans text-site-muted text-xs mt-0.5">
                    {t.location}
                  </div>
                </div>
                <span className="text-[11px] font-sans font-semibold text-brand-green bg-brand-green/8 px-2.5 py-1 rounded-full whitespace-nowrap">
                  {t.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
