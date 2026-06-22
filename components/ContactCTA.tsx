"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Something went wrong.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-navy py-20 lg:py-28 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-green/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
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
                Get Started
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Book Your Free
              <br />
              <span className="text-gold">Consultation Today</span>
            </h2>
            <p className="font-sans text-white/70 text-lg leading-relaxed mb-8">
              No obligation. No pressure. Understand your full tax position —
              corporate, individual, and multi-state — in 30 minutes with one
              of our CPAs.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Free 30-minute CPA consultation",
                "Multi-state nexus review included",
                "Immediate tax savings assessment",
                "No commitment required",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 bg-gold/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-3 h-3 text-gold"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-sans text-white/80 text-sm">{item}</span>
                </div>
              ))}
            </div>

            {/* Offices */}
            <div className="border-t border-white/10 pt-8">
              <p className="font-sans text-white/40 text-xs uppercase tracking-widest mb-4">
                Our Offices
              </p>
              <div className="flex flex-wrap gap-3">
                {["New York", "Delaware", "Canada", "India"].map((city) => (
                  <span
                    key={city}
                    className="font-sans text-white/70 text-sm border border-white/15 px-3 py-1 rounded-full"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-2xl p-8 sm:p-10 shadow-2xl shadow-navy-dark/30"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center h-64">
                <div className="w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-8 h-8 text-brand-green"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-navy mb-2">
                  Thank You!
                </h3>
                <p className="font-sans text-site-muted text-sm">
                  We&apos;ll reach out within one business day to schedule your
                  free consultation.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display text-2xl font-bold text-navy mb-2">
                  Schedule a Free Call
                </h3>
                <p className="font-sans text-site-muted text-sm mb-8">
                  Fill in your details and a CPA will reach out within one
                  business day.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-sans text-xs font-semibold text-site-text uppercase tracking-wider mb-1.5 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="John Smith"
                        className="w-full border border-site-gray rounded-lg px-4 py-3 font-sans text-sm text-site-text placeholder:text-site-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-xs font-semibold text-site-text uppercase tracking-wider mb-1.5 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="john@company.com"
                        className="w-full border border-site-gray rounded-lg px-4 py-3 font-sans text-sm text-site-text placeholder:text-site-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="font-sans text-xs font-semibold text-site-text uppercase tracking-wider mb-1.5 block">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="+1 (555) 000-0000"
                        className="w-full border border-site-gray rounded-lg px-4 py-3 font-sans text-sm text-site-text placeholder:text-site-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-sans text-xs font-semibold text-site-text uppercase tracking-wider mb-1.5 block">
                        Business Type
                      </label>
                      <select
                        value={form.businessType}
                        onChange={(e) =>
                          setForm({ ...form, businessType: e.target.value })
                        }
                        className="w-full border border-site-gray rounded-lg px-4 py-3 font-sans text-sm text-site-text focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors bg-white"
                      >
                        <option value="">Select type</option>
                        <option>C-Corporation</option>
                        <option>S-Corporation</option>
                        <option>LLC</option>
                        <option>Sole Proprietor</option>
                        <option>Individual</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-sans text-xs font-semibold text-site-text uppercase tracking-wider mb-1.5 block">
                      Brief Description
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell us about your tax situation or what you need help with..."
                      className="w-full border border-site-gray rounded-lg px-4 py-3 font-sans text-sm text-site-text placeholder:text-site-muted/50 focus:outline-none focus:border-navy focus:ring-1 focus:ring-navy transition-colors resize-none"
                    />
                  </div>

                  {error && (
                    <p className="font-sans text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gold hover:bg-gold-light disabled:opacity-60 disabled:cursor-not-allowed text-navy font-sans font-bold text-sm py-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Book My Free Consultation
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="font-sans text-site-muted text-xs text-center">
                    We respond within one business day. No spam, ever.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
