"use client";

import { motion } from "framer-motion";

const ALL_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA",
  "HI","ID","IL","IN","IA","KS","KY","LA","ME","MD",
  "MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC",
  "SD","TN","TX","UT","VT","VA","WA","WV","WI","WY",
  "DC",
];

// States with high nexus enforcement / most common triggers
const NEXUS_STATES = new Set([
  "CA","NY","TX","FL","WA","IL","PA","OH","GA","MA",
  "NJ","NC","VA","CO","AZ","MI","MN","TN","MD","WI",
  "NV","UT","OR","MO","CT","SC","IN","KY","AL","OK",
]);

export default function NexusMap() {
  return (
    <section className="bg-navy py-20 lg:py-28 relative overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-gold/50" />
              <span className="text-gold text-xs font-sans font-semibold uppercase tracking-[0.2em]">
                Economic Nexus
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Do You Know Where
              <br />
              <span className="text-gold">Your Business Owes Tax?</span>
            </h2>

            <p className="font-sans text-white/65 text-base leading-relaxed mb-5">
              Since the Supreme Court's 2018 <em>South Dakota v. Wayfair</em> decision,
              economic nexus has fundamentally transformed U.S. sales tax
              obligations. If your business sells across state lines, you may
              have unregistered tax liabilities in dozens of states — without
              knowing it.
            </p>

            <p className="font-sans text-white/65 text-base leading-relaxed mb-8">
              Our nexus study identifies every state where you've crossed the
              economic threshold, quantifies your exposure, and creates a
              remediation plan — before regulators do.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-navy font-sans font-bold text-sm px-7 py-3.5 rounded transition-colors duration-200"
            >
              Request Free Nexus Review
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>

          {/* Right: state grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="rounded-2xl border border-white/8 bg-white/3 p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <p className="font-sans text-white/50 text-xs uppercase tracking-widest">
                  Nexus exposure by state
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-gold" />
                    <span className="font-sans text-white/50 text-[11px]">High risk</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-sm bg-white/15" />
                    <span className="font-sans text-white/50 text-[11px]">Evaluate</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-10 gap-1.5">
                {ALL_STATES.map((state, i) => {
                  const isHot = NEXUS_STATES.has(state);
                  return (
                    <motion.div
                      key={state}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.012 }}
                      className={`aspect-square rounded flex items-center justify-center text-[9px] sm:text-[10px] font-sans font-bold transition-all duration-200 cursor-default select-none ${
                        isHot
                          ? "bg-gold text-navy shadow-sm shadow-gold/30"
                          : "bg-white/10 text-white/40 hover:bg-white/20 hover:text-white/70"
                      }`}
                      title={state}
                    >
                      {state}
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-5 pt-5 border-t border-white/8 flex items-center justify-between">
                <span className="font-sans text-white/40 text-xs">
                  {NEXUS_STATES.size} states flagged for common nexus triggers
                </span>
                <span className="font-sans text-gold text-xs font-semibold">
                  Free review →
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
