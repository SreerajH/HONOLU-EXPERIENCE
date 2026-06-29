"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { daySteps } from "@/lib/farm";

// Six light stages: dawn → morning → midday → afternoon → golden hour → dusk
const lightStages = [
  { bg: "#fce4c2", mid: "#f9d4a8", end: "#e8b87a", angle: "160deg" }, // dawn
  { bg: "#fdf3e0", mid: "#f9e4b4", end: "#e8c878", angle: "155deg" }, // morning
  { bg: "#fdf9ee", mid: "#f5e8c0", end: "#d8b878", angle: "150deg" }, // midday
  { bg: "#f8e8c8", mid: "#e8b878", end: "#c87838", angle: "145deg" }, // afternoon
  { bg: "#f0a858", mid: "#c86030", end: "#8f3a18", angle: "140deg" }, // golden hour
  { bg: "#6a3020", mid: "#3a1a10", end: "#241f1a", angle: "135deg" }, // dusk
];

function gradientFor(idx: number) {
  const s = lightStages[Math.max(0, Math.min(idx, lightStages.length - 1))];
  return `linear-gradient(${s.angle}, ${s.bg} 0%, ${s.mid} 45%, ${s.end} 100%)`;
}

// Static golden-hour for reduced-motion
const STATIC_GRADIENT = gradientFor(4);

export default function DayOnFarm() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [bgGradient, setBgGradient] = useState(gradientFor(0));

  // Always call hooks unconditionally
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (reduced) return;
    const idx = Math.round(v * (lightStages.length - 1));
    setBgGradient(gradientFor(idx));
  });

  return (
    <section id="farm" ref={sectionRef} className="relative">
      {/* Background layer */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 transition-[background] duration-700 ease-in-out"
        style={{ background: reduced ? STATIC_GRADIENT : bgGradient }}
      />

      <div className="max-w-content mx-auto px-5 md:px-8 py-24 md:py-36">
        <Reveal>
          <p className="text-eyebrow text-terracotta/80 tracking-[0.22em] mb-3">
            A Day on the Farm
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-display-lg text-charcoal mb-4 max-w-lg leading-[1.08]">
            From dawn to bonfire —
            <br />
            <em>every hour unhurried.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="wheat-line max-w-xs mb-16" />
        </Reveal>

        <div className="space-y-20 md:space-y-28">
          {daySteps.map((step, i) => {
            const isEven = i % 2 === 0;
            return (
              <Reveal key={step.label} delay={0.06} y={32}>
                <div
                  className={`grid md:grid-cols-12 gap-8 md:gap-12 items-center ${
                    isEven ? "" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Image */}
                  <div className={`md:col-span-5 ${!isEven ? "md:col-start-8" : ""} relative aspect-[4/3] overflow-hidden`}>
                    <Image
                      src={step.image}
                      alt={step.label}
                      fill
                      sizes="(max-width:768px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  {/* Text */}
                  <div className={`md:col-span-7 ${!isEven ? "md:row-start-1 md:col-start-1 md:pr-8" : "md:pl-8"}`}>
                    <p className="text-eyebrow text-charcoal/50 tracking-[0.22em] mb-2">
                      {step.time}
                    </p>
                    <h3 className="font-display text-display-md text-charcoal mb-4 leading-[1.12]">
                      {step.label}
                    </h3>
                    <p className="text-charcoal-muted leading-relaxed text-[0.96rem] max-w-sm">
                      {step.copy}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
