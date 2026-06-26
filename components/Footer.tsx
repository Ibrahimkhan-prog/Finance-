"use client";
import { motion } from "framer-motion";
import { Share2, Globe, Mail, MapPin, Phone } from "lucide-react";
import { NAV_ITEMS } from "@/lib/data";

const SOCIALS = [
  { icon: Share2, label: "Social", href: "#" },
  { icon: Globe, label: "Website", href: "#" },
  { icon: Mail, label: "Email", href: "mailto:hello@apexwealth.ca" },
];

const LEGAL_LINKS = ["Privacy Policy", "Terms of Service", "Regulatory Disclosures"];

export default function Footer() {
  const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-amber-500 to-amber-700 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-white font-display font-bold text-sm">A</span>
              </div>
              <div>
                <div className="font-display font-semibold text-lg text-white leading-none">
                  Haroon Ahmed
                </div>
                <div className="text-xs text-slate-500 mt-0.5">Private Advisory</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
  Independent insurance advisor helping Canadian families protect what
  matters most — with honest advice, zero pressure, and a free first
  consultation.
</p>
            <div className="flex gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/5 hover:bg-amber-500/20 hover:text-amber-400 flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white text-sm font-semibold mb-5 uppercase tracking-wider">Navigation</p>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleScroll(item.href)}
                    className="text-sm hover:text-amber-400 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white text-sm font-semibold mb-5 uppercase tracking-wider">Services</p>
            <ul className="space-y-3">
              {[
                "Wealth Management",
                "Retirement Planning",
                "Life Insurance",
                "Estate Planning",
                "Tax Strategy",
                "Business Advisory",
              ].map((service) => (
                <li key={service}>
                  <span className="text-sm cursor-default hover:text-slate-300 transition-colors">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-sm font-semibold mb-5 uppercase tracking-wider">Contact</p>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <span>1200 McGill College Ave, Suite 1100<br />Montréal, QC H3B 4G7</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>+1 (514) 555-0180</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>huroonahmed21@gmail.com</span>
              </li>
            </ul>

            <motion.button
              onClick={() => handleScroll("#contact")}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-white text-sm font-semibold rounded-full transition-colors"
            >
              Free Consultation
            </motion.button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © 2026 Apex Wealth Advisory Inc. All rights reserved. Registered
            financial advisory firm.
          </p>
          <div className="flex gap-5">
            {LEGAL_LINKS.map((link) => (
              <button
                key={link}
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pb-8">
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-slate-600">Disclaimer:</strong> The
            information on this website is for informational purposes only and
            does not constitute financial, tax, or legal advice. Past performance
            is not indicative of future results. Please consult a qualified
            professional before making any financial decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}
