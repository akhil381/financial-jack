const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Corporate Tax Services",
  "Individual Tax Services",
  "Sales & Use Tax (SALT)",
  "Economic Nexus Analysis",
  "Bookkeeping Services",
  "Tax Advisory & Planning",
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gold rounded flex items-center justify-center flex-shrink-0">
                <span className="text-navy font-display font-bold text-sm">FJ</span>
              </div>
              <span className="text-white font-display font-semibold text-lg">
                Financial Jack
              </span>
            </div>
            <p className="font-sans text-white/50 text-sm leading-relaxed mb-5">
              Precision Tax. Strategic Advisory.
            </p>
            <p className="font-sans text-white/40 text-xs leading-relaxed">
              U.S.-focused CPA and tax advisory firm serving businesses and
              high-income individuals across the United States and globally.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-sans font-semibold text-white/90 text-sm uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-sans text-white/50 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-sans font-semibold text-white/90 text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="font-sans text-white/50 hover:text-white text-sm transition-colors duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans font-semibold text-white/90 text-sm uppercase tracking-wider mb-4">
              Our Offices
            </h4>
            <ul className="space-y-3">
              {[
                { city: "New York, NY", country: "United States" },
                { city: "Wilmington, DE", country: "United States" },
                { city: "Toronto", country: "Canada" },
                { city: "Mumbai", country: "India" },
              ].map((o) => (
                <li key={o.city} className="font-sans">
                  <span className="text-white/70 text-sm">{o.city}</span>
                  <span className="text-white/30 text-xs block">{o.country}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-white/30 text-xs">
            &copy; {new Date().getFullYear()} Financial Jack. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="font-sans text-white/30 hover:text-white/60 text-xs transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-sans text-white/30 hover:text-white/60 text-xs transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#contact"
              className="font-sans text-gold/70 hover:text-gold text-xs transition-colors font-medium"
            >
              Book Free Consultation →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
