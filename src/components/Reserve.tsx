"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import Reveal from "./Reveal";
import { farm } from "@/lib/farm";

export default function Reserve() {
  const [form, setForm] = useState({ name: "", dates: "", guests: "", message: "" });

  const waLink = () => {
    const text = encodeURIComponent(
      `Hi Honolu! I'd like to enquire about a stay.\n\nName: ${form.name}\nDates: ${form.dates}\nGuests: ${form.guests}\nMessage: ${form.message}`
    );
    return `https://wa.me/${farm.whatsapp}?text=${text}`;
  };

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <section id="reserve" className="py-24 md:py-32 bg-cream-d">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-12 md:gap-20">
          {/* Left — contact + info */}
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-eyebrow text-terracotta tracking-[0.22em] mb-3">Reserve</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-display-md text-charcoal mb-6 leading-[1.1]">
                Come stay.
                <br />
                <em>The farm is waiting.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-charcoal-muted text-[0.96rem] leading-relaxed mb-10">
                Reach us on WhatsApp or Instagram to plan your stay. Enquiries are typically answered within a few hours.
              </p>
            </Reveal>

            {/* WhatsApp */}
            <Reveal delay={0.2}>
              <a
                href={`https://wa.me/${farm.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full bg-olive text-cream px-6 py-4 mb-4 hover:bg-olive-d transition-colors duration-200 group"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.091.538 4.057 1.484 5.769L.057 23.882a.5.5 0 0 0 .61.61l6.249-1.435A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.003-1.372l-.358-.214-3.71.852.869-3.62-.234-.371A9.818 9.818 0 0 1 2.182 12C2.182 6.571 6.571 2.182 12 2.182S21.818 6.571 21.818 12 17.429 21.818 12 21.818z" />
                </svg>
                <span className="text-[0.78rem] tracking-[0.14em] uppercase font-medium">
                  Chat on WhatsApp
                </span>
                <span className="ml-auto text-cream/50 group-hover:text-cream/80 transition-colors">→</span>
              </a>
            </Reveal>

            {/* Instagram */}
            <Reveal delay={0.26}>
              <a
                href={`https://instagram.com/${farm.instagram?.replace("@", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 w-full border border-charcoal/20 text-charcoal px-6 py-4 mb-10 hover:border-charcoal/50 transition-colors duration-200 group"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-terracotta shrink-0" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                <span className="text-[0.78rem] tracking-[0.14em] uppercase font-medium">
                  {farm.instagram || "@honoluexperience"}
                </span>
                <span className="ml-auto text-charcoal/30 group-hover:text-charcoal/60 transition-colors">→</span>
              </a>
            </Reveal>

            {/* How to reach */}
            <Reveal delay={0.3}>
              <div className="flex gap-3 text-[0.88rem] text-charcoal-muted">
                <MapPin size={16} className="text-terracotta mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium text-charcoal mb-1">{farm.address.display}</p>
                  <p className="leading-relaxed">
                    Detailed directions shared on booking confirmation. Nearest town: [FILL]. Pick-up available on request.
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Map embed */}
            {farm.mapEmbed && (
              <Reveal delay={0.36} className="mt-8">
                <iframe
                  src={farm.mapEmbed}
                  title="Honolu Experience location map"
                  className="w-full h-48 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Reveal>
            )}
          </div>

          {/* Right — enquiry form */}
          <div className="md:col-span-7">
            <Reveal delay={0.1}>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.open(waLink(), "_blank");
                }}
                className="space-y-5"
                noValidate
              >
                <p className="text-eyebrow text-charcoal-muted tracking-[0.18em] mb-6">
                  Send an enquiry
                </p>

                <div>
                  <label htmlFor="name" className="block text-[0.78rem] font-medium text-charcoal mb-2 tracking-wide">
                    Your name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Priya Krishnan"
                    className="w-full bg-transparent border border-charcoal/25 px-4 py-3 text-[0.92rem] text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dates" className="block text-[0.78rem] font-medium text-charcoal mb-2 tracking-wide">
                      Dates
                    </label>
                    <input
                      id="dates"
                      type="text"
                      value={form.dates}
                      onChange={update("dates")}
                      placeholder="e.g. 12–14 Aug"
                      className="w-full bg-transparent border border-charcoal/25 px-4 py-3 text-[0.92rem] text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="guests" className="block text-[0.78rem] font-medium text-charcoal mb-2 tracking-wide">
                      Guests
                    </label>
                    <input
                      id="guests"
                      type="text"
                      value={form.guests}
                      onChange={update("guests")}
                      placeholder="e.g. 2 adults"
                      className="w-full bg-transparent border border-charcoal/25 px-4 py-3 text-[0.92rem] text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-[0.78rem] font-medium text-charcoal mb-2 tracking-wide">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us what you're looking for — a weekend retreat, a celebration, a slow week away…"
                    className="w-full bg-transparent border border-charcoal/25 px-4 py-3 text-[0.92rem] text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-terracotta transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-terracotta text-cream py-4 text-[0.78rem] tracking-[0.2em] uppercase font-medium hover:bg-terracotta-d transition-colors duration-200"
                >
                  Send via WhatsApp
                </button>

                <p className="text-[0.75rem] text-charcoal/40 text-center">
                  Tapping the button opens WhatsApp with your message pre-filled.
                </p>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
