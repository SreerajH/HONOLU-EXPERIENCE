"use client";
import { motion, useReducedMotion } from "framer-motion";
import { farm } from "@/lib/farm";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      className="relative min-h-screen flex items-end overflow-hidden"
      style={{
        background: "linear-gradient(150deg, #2a2118 0%, #241f1a 45%, #2e3820 100%)",
      }}
    >
      {/* Linen texture overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Decorative wheat horizontal rule — mid-page */}
      <motion.div
        aria-hidden="true"
        className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex items-center px-5 md:px-8"
        initial={{ opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left" }}
      >
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-wheat/20 to-transparent" />
      </motion.div>

      {/* Large background word — decorative */}
      <motion.span
        aria-hidden="true"
        className="absolute right-0 top-1/2 -translate-y-[55%] font-display text-[clamp(8rem,20vw,18rem)] leading-none text-wheat/[0.04] select-none pointer-events-none tracking-tight pr-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.1 }}
      >
        HONOLU
      </motion.span>

      {/* Top-left: location tag */}
      <motion.div
        className="absolute top-24 left-5 md:left-8 flex items-center gap-3"
        initial={{ opacity: 0, x: reduced ? 0 : -12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
      >
        <div className="w-4 h-px bg-wheat/50" />
        <span className="text-eyebrow text-wheat/50 tracking-[0.22em]">{farm.kicker}</span>
      </motion.div>

      {/* Text block — lower left */}
      <div className="relative z-10 max-w-content mx-auto px-5 md:px-8 pb-20 md:pb-28 w-full">
        <div className="max-w-2xl">
          <motion.h1
            className="font-display text-display-xl text-cream leading-[1.03] mb-6"
            initial={{ opacity: 0, y: reduced ? 0 : 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Slow days,
            <br />
            <em className="not-italic text-wheat">grown well.</em>
          </motion.h1>

          <motion.p
            className="text-cream/60 text-base md:text-lg font-light leading-relaxed mb-10 max-w-sm"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            A working farm, a luxury stay. Wake to birdsong and harvests.
            Sleep under stars. Eat what the land gives today.
          </motion.p>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.85 }}
          >
            <a
              href="#stay"
              className="inline-block text-[0.72rem] tracking-[0.2em] uppercase font-medium text-cream border border-cream/30 px-6 py-3 hover:bg-cream hover:text-charcoal transition-colors duration-200"
            >
              Plan your escape
            </a>
            <a
              href="#gallery"
              className="text-[0.68rem] tracking-[0.18em] uppercase font-medium text-wheat/60 hover:text-wheat transition-colors duration-200"
            >
              See the farm →
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 right-8 md:right-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-wheat/40" />
        <span className="text-wheat/50 text-[0.58rem] tracking-[0.25em] uppercase rotate-90 origin-center mt-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
