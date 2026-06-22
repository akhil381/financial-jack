"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is economic nexus and does my business have it?",
    a: "Economic nexus is a standard established by the Supreme Court's 2018 South Dakota v. Wayfair decision that requires businesses to collect and remit sales tax in states where they exceed certain sales thresholds — even without a physical presence. Most states set this at $100,000 in sales or 200 transactions annually. If your business sells products or services across state lines, you likely have nexus exposure. Our free nexus review will identify exactly where you're obligated.",
  },
  {
    q: "What is SALT compliance and why does it matter?",
    a: "SALT stands for State and Local Tax. SALT compliance refers to accurately calculating, collecting, and remitting sales and use taxes to every applicable state jurisdiction. Non-compliance can result in audits, back taxes, interest, and significant penalties. With 45 states plus D.C. having a sales tax, multi-state sellers face one of the most complex compliance landscapes in U.S. tax law.",
  },
  {
    q: "Do I need to register for sales tax in multiple states?",
    a: "If your business has economic nexus in a state (based on sales volume or transaction count), you're legally required to register, collect, and remit sales tax there. Our economic nexus analysis determines which states apply to you and creates a registration and compliance roadmap.",
  },
  {
    q: "What is a nexus study and how does it work?",
    a: "A nexus study is a formal analysis of your business's connections to various states — physical locations, employees, inventory, and sales volume — to determine where you have tax obligations. We review your sales data, operational footprint, and revenue by state, then produce a clear report showing which states require registration and filing.",
  },
  {
    q: "What's the difference between a CPA and a tax preparer?",
    a: "A CPA (Certified Public Accountant) is a licensed professional who has passed the Uniform CPA Exam and met state education and experience requirements. CPAs can represent clients before the IRS, provide advisory services, and carry legal accountability for their work. A basic tax preparer has no mandatory licensing or professional standards. At Financial Jack, every engagement is led by a credentialed CPA or CA.",
  },
  {
    q: "How does the free consultation work?",
    a: "Book a 30-minute call with one of our CPAs at no charge and with no obligation. We'll discuss your business structure, current tax situation, any compliance concerns, and potential savings opportunities. By the end of the call, you'll have a clear picture of where you stand and what we can do for you.",
  },
  {
    q: "Do you work with businesses outside the U.S.?",
    a: "Yes. Our offices in Canada and India allow us to work with foreign businesses that have U.S. tax obligations — including multi-state SALT exposure, federal income tax filings, and corporate compliance. All our services remain focused on U.S. tax law.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-site-white py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Common Questions
            </span>
            <div className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-site-muted text-lg">
            Clear answers on tax, nexus, and our services.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border border-site-gray rounded-xl overflow-hidden bg-white"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-site-gray/30 transition-colors duration-200"
                aria-expanded={open === i}
              >
                <span className="font-sans font-semibold text-navy text-sm sm:text-base pr-4">
                  {faq.q}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border border-site-gray flex items-center justify-center transition-all duration-300 ${
                    open === i ? "bg-navy border-navy" : "bg-white"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      open === i ? "rotate-45 text-white" : "text-navy"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 border-t border-site-gray">
                      <p className="font-sans text-site-muted text-sm leading-relaxed pt-4">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
