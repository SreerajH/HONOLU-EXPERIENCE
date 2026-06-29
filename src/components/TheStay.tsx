import Image from "next/image";
import Reveal from "./Reveal";
import { stayDetails } from "@/lib/farm";

export default function TheStay() {
  return (
    <section id="stay" className="py-24 md:py-32">
      <div className="max-w-content mx-auto px-5 md:px-8">
        {/* Kicker */}
        <Reveal>
          <p className="text-eyebrow text-terracotta tracking-[0.22em] mb-3">The Stay</p>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start mt-6">
          {/* Image — left, 7 cols */}
          <Reveal delay={0.05} className="md:col-span-7">
            <div className="relative aspect-[4/3] md:aspect-[3/2] overflow-hidden">
              <Image
                src="/images/stay.jpg"
                alt="A luxury farm cottage at Honolu Experience — warm wood interiors, private sit-out, surrounded by the farm"
                fill
                sizes="(max-width:768px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Text — right, 5 cols */}
          <div className="md:col-span-5 md:pt-4">
            <Reveal delay={0.1}>
              <h2 className="font-display text-display-md text-charcoal mb-6 leading-[1.12]">
                Where luxury meets
                <br />
                <em>the land.</em>
              </h2>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="text-charcoal-muted leading-relaxed mb-8 text-[0.97rem]">
                Our cottages are built from the earth — clay walls that breathe, teak that darkens with the years, stone floors cool by morning. Each suite opens onto its own sit-out, positioned to catch the best light at the hour you wake. Luxury, here, means nothing between you and the farm.
              </p>
            </Reveal>

            {/* Detail list */}
            <Reveal delay={0.26}>
              <ul className="space-y-3">
                {stayDetails.map((detail, i) => (
                  <li key={i} className="flex items-center gap-3 text-[0.88rem] text-charcoal-m font-medium">
                    <span className="w-1 h-1 rounded-full bg-terracotta shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-10 pt-8 border-t border-charcoal/10">
                <a
                  href="#reserve"
                  className="text-[0.72rem] tracking-[0.2em] uppercase font-medium text-terracotta hover:underline underline-offset-4 decoration-terracotta/40"
                >
                  Enquire about a stay →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
