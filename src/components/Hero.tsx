"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { farm } from "@/lib/farm";

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative min-h-screen flex items-end overflow-hidden">
      {/* Full-bleed farm photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-farm.jpg"
          alt="Golden-hour view of the Honolu Experience farm — open fields bathed in warm light"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Gradient: transparent top, rich dark at bottom-left for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-transparent to-transparent" />
      </div>

      {/* Text — lower left */}
      <div className="relative z-10 max-w-content mx-auto px-5 md:px-8 pb-20 md:pb-28 w-full">
        <div className="max-w-xl">
          <motion.p
            className="text-eyebrow text-wheat/90 mb-4"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {farm.kicker}
          </motion.p>

          <motion.h1
            className="font-display text-display-xl text-cream leading-[1.04] mb-5"
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            Slow days,
            <br />
            <em className="not-italic text-wheat">grown well.</em>
          </motion.h1>

          <motion.p
            className="text-cream/80 text-base md:text-lg font-light leading-relaxed mb-8 max-w-sm"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            A working farm, a luxury stay. Wake to birdsong and harvests.
            Sleep under stars. Eat what the land gives today.
          </motion.p>

          <motion.a
            href="#stay"
            className="inline-block text-[0.72rem] tracking-[0.2em] uppercase font-medium text-cream border border-cream/50 px-6 py-3 hover:bg-cream hover:text-charcoal transition-colors duration-250"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Plan your escape
          </motion.a>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 right-8 md:right-10 flex flex-col items-center gap-2 opacity-60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 1.2, duration: 0.5 }}
        aria-hidden="true"
      >
        <div className="w-px h-10 bg-wheat/60 animate-[fadeIn_2s_ease_infinite_alternate]" />
        <span className="text-wheat text-[0.58rem] tracking-[0.25em] uppercase rotate-90 origin-center mt-2">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
