"use client";
import { motion } from "framer-motion";
import { Award, Users, ThumbsUp, Zap } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountUp } from "@/hooks/useCountUp";
import { STATS } from "@/lib/data";

function StatCounter({ stat }: { stat: (typeof STATS)[0] }) {
  const { count, ref } = useCountUp(stat.value, 2000);
  return (
    <div ref={ref} className="text-center p-6 rounded-2xl bg-white shadow-sm border border-slate-100">
      <div className="font-display text-4xl font-bold text-slate-900 mb-1">
        {stat.suffix === "$" ? stat.suffix : ""}{count}{stat.suffix !== "$" ? stat.suffix : ""}
      </div>
      <div className="text-slate-500 text-sm">{stat.label}</div>
    </div>
  );
}

const HIGHLIGHTS = [
  {
    icon: Award,
    title: "Licensed & Regulated",
    desc: "Fully licensed insurance advisor operating under Canadian regulatory standards.",
  },
  {
    icon: Users,
    title: "Independent Advisor",
    desc: "Not tied to any single insurer — recommendations based on your needs alone.",
  },
  {
    icon: ThumbsUp,
    title: "500+ Families Protected",
    desc: "A growing practice built entirely on referrals and trust.",
  },
  {
    icon: Zap,
    title: "Fast, Simple Process",
    desc: "From first conversation to coverage in place — without the runaround.",
  },
];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left — Advisor card */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="relative z-10"
            >
              <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 aspect-[4/5] max-w-md relative">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                  <div className="w-24 h-24 rounded-full bg-amber-500/20 border-2 border-amber-400/40 flex items-center justify-center">
                    <span className="font-display text-4xl font-bold text-amber-400">H</span>
                  </div>
                  <div className="text-center">
                    <p className="font-display text-2xl font-bold text-white">Huroon Ahmed</p>
                    <p className="text-amber-400 text-sm font-semibold mt-1 tracking-wide uppercase">
                      Insurance Advisor
                    </p>
                    <div className="w-12 h-px bg-amber-500/40 mx-auto my-4" />
                    <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
                      Helping Canadian families get the right life insurance coverage —
                      honestly, independently, and without the pressure.
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-slate-900/70 to-transparent" />
              </div>

              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-5 z-20 border border-slate-100">
                <p className="text-slate-500 text-xs mb-1">Consultation</p>
                <p className="font-display text-2xl font-bold text-slate-900">Free</p>
                <p className="text-amber-600 text-xs font-medium mt-0.5">No obligation</p>
              </div>
            </motion.div>

            <div className="absolute top-8 left-8 right-8 bottom-8 bg-amber-100 rounded-3xl -z-10" />
          </div>

          {/* Right — Content */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-12 bg-amber-500" />
              <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">
                About Huroon
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6"
            >
              Independent advice.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">
                Your interests first.
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-500 leading-relaxed mb-6"
            >
              Huroon Ahmed is an independent insurance advisor helping families
              and individuals across Canada get the coverage they need — without
              the confusion or the hard sell. Because he works independently, his
              only loyalty is to you.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-slate-500 leading-relaxed mb-10"
            >
              Whether you are looking for term life to protect your mortgage,
              permanent coverage to build long-term value, or critical illness
              insurance for peace of mind — Huroon will walk you through every
              option clearly and honestly, then help you choose what actually
              fits your life and budget.
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {HIGHLIGHTS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                    className="flex gap-3 p-4 rounded-xl bg-white border border-slate-100"
                  >
                    <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-slate-900 font-semibold text-sm">{item.title}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((stat) => (
                <StatCounter key={stat.label} stat={stat} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}