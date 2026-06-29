import Image from "next/image";
import Reveal from "./Reveal";
import { tableDishes } from "@/lib/farm";

export default function TheTable() {
  return (
    <section id="table" className="py-24 md:py-32 bg-charcoal overflow-hidden">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-14">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-eyebrow text-wheat/70 tracking-[0.22em] mb-3">The Table</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-display-lg text-cream leading-[1.08]">
                Picked this morning.
                <br />
                <em className="text-wheat">On your plate tonight.</em>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14} className="md:col-span-5">
            <p className="text-cream/60 leading-relaxed text-[0.96rem]">
              Every meal at Honolu begins in the field. Seasonal, just-harvested menus change with the land — never a fixed recipe, always the honest flavour of what grew best this week. Cooked simply, served generously, eaten slowly.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Edge-to-edge food photography */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0.5">
        {tableDishes.map((dish, i) => (
          <Reveal key={dish.src} delay={i * 0.1}>
            <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden group">
              <Image
                src={dish.src}
                alt={dish.alt}
                fill
                sizes="(max-width:768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="max-w-content mx-auto px-5 md:px-8 mt-12">
        <Reveal>
          <div className="flex items-center justify-between border-t border-cream/10 pt-8">
            <p className="text-cream/50 text-[0.85rem] italic font-display">
              Menus change seasonally — we cook what the farm gives us.
            </p>
            <a
              href="#reserve"
              className="text-[0.68rem] tracking-[0.2em] uppercase font-medium text-wheat border border-wheat/40 px-5 py-2.5 hover:bg-wheat hover:text-charcoal transition-colors duration-200 shrink-0 ml-6"
            >
              Reserve a table
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
