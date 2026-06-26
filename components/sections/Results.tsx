"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CATEGORY_COLORS: Record<string, string> = {
  "Retirement Planning": "bg-blue-50 text-blue-700 border-blue-100",
  "Tax Strategy": "bg-emerald-50 text-emerald-700 border-emerald-100",
  "Estate Planning": "bg-purple-50 text-purple-700 border-purple-100",
  Insurance: "bg-amber-50 text-amber-700 border-amber-100",
};

export default function Results() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="results" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div ref={ref} className="max-w-2xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-amber-500" />
            <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase">
              Client Results
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl font-bold text-slate-900 leading-tight mb-6"
          >
            Real outcomes.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">
              Real people.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-lg leading-relaxed"
          >
            Every situation is different. Here is a sample of what proactive
            planning has done for clients like yours.
          </motion.p>
        </div>

        {/* Results grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ y: -4 }}
              className="group relative p-8 rounded-2xl border border-slate-100 hover:border-amber-200 hover:shadow-xl hover:shadow-slate-900/5 transition-all duration-300 bg-gradient-to-br from-white to-slate-50/50 overflow-hidden"
            >
              {/* Decorative number */}
              <div className="absolute top-6 right-8 font-display text-7xl font-bold text-slate-100 group-hover:text-amber-50 transition-colors select-none">
                0{project.id}
              </div>

              <div className="relative">
                <div className="mb-5">
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${
                      CATEGORY_COLORS[project.category] ||
                      "bg-slate-50 text-slate-600 border-slate-200"
                    }`}
                  >
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-slate-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-amber-700 font-semibold uppercase tracking-wide mb-1">
                      Outcome
                    </p>
                    <p className="text-slate-800 text-sm font-medium">
                      {project.result}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 p-10 sm:p-14 flex flex-col sm:flex-row items-center justify-between gap-8"
        >
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
              What could your outcome look like?
            </h3>
            <p className="text-slate-400">
              Every plan starts with a conversation. No commitment required.
            </p>
          </div>
          <motion.button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="flex-shrink-0 flex items-center gap-2 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-full shadow-lg shadow-amber-500/25 transition-colors"
          >
            Start Your Plan
            <ArrowUpRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
