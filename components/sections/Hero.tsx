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
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-amber-400 text-sm font-semibold tracking-widest uppercase mb-6"
            >
              Independent Insurance Advisor — Canada
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] mb-6"
            >
              Protect your{" "}
              <span className="block">
                family.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                  Simply.
                </span>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-slate-300 leading-relaxed mb-10 max-w-xl"
            >
              Huroon Ahmed helps Canadian families find the right life insurance
              coverage — term, permanent, and critical illness — with honest,
              independent advice and no pressure. Your first consultation is
              completely free.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <motion.button
                onClick={() => handleScroll("#contact")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-full text-base shadow-lg shadow-amber-500/25 transition-colors"
              >
                Book Free Consultation
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                onClick={() => handleScroll("#services")}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 hover:border-white/40 text-white font-medium rounded-full text-base transition-colors"
              >
                See Coverage Options
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              {TRUST_BADGES.map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="text-slate-400 text-sm">{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hidden lg:flex flex-col gap-6"
          >
            {[
              {
                value: "500+",
                label: "Families protected across Canada.",
              },
              {
                value: "$0",
                label: "Cost for your first consultation. No obligation, ever.",
              },
              {
                value: "3",
                label: "Types of coverage: term life, permanent life, and critical illness.",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.value}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.12 }}
                className="flex items-start gap-6 py-6 border-b border-white/8 last:border-0"
              >
                <span className="font-display text-5xl font-bold text-amber-400 leading-none w-28 shrink-0">
                  {stat.value}
                </span>
                <p className="text-slate-400 text-base leading-relaxed pt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}