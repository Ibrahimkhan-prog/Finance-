"use client";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";

const TRUST_BADGES = [
  "100% Independent Advice",
  "500+ Families Protected",
  "Free Consultation",
];

export default function Hero() {
  const handleScroll = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-gradient-to-b from-slate-100 to-white">

      {/* Top content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-10 w-full">

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center text-slate-400 text-sm font-medium tracking-[0.3em] uppercase mb-5"
        >
          Secure Your
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-center text-6xl sm:text-7xl lg:text-[96px] font-bold text-slate-900 leading-[0.98] mb-7 tracking-tight"
        >
          Family Insurance
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-slate-500 text-base sm:text-lg max-w-md mx-auto mb-10 leading-relaxed"
        >
          Huroon Ahmed offers honest, independent life insurance plans tailored
          to your family, your life, and your budget.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <motion.button
            onClick={() => handleScroll("#contact")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-full text-base transition-colors shadow-lg shadow-slate-900/15"
          >
            Get A Quote
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.button
            onClick={() => handleScroll("#services")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-8 py-4 text-slate-700 font-medium text-base transition-colors hover:text-slate-900"
          >
            <span className="w-6 h-6 rounded-full border-2 border-slate-400 flex items-center justify-center">
              <span className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-slate-500 ml-0.5" />
            </span>
            Explore Plans
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12"
        >
          {TRUST_BADGES.map((badge) => (
            <div key={badge} className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="text-slate-400 text-sm">{badge}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Hero image panel */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mx-4 sm:mx-8 lg:mx-16 rounded-3xl overflow-hidden h-[320px] sm:h-[400px] lg:h-[460px] relative"
      >
        <img
          src="https://images.unsplash.com/photo-1609220136736-443140cffec6?w=1400&q=80&fit=crop"
          alt="Happy family at home"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />
      </motion.div>

      <div className="h-16" />
    </section>
  );
}