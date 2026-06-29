"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import Reveal from "./Reveal";
import { galleryImages } from "@/lib/farm";

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = () => setLightbox(null);

  return (
    <section id="gallery" className="py-24 md:py-32">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal>
          <p className="text-eyebrow text-terracotta tracking-[0.22em] mb-3">Gallery</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display text-display-md text-charcoal mb-12 leading-[1.1]">
            The farm in every light.
          </h2>
        </Reveal>

        {/* Warm masonry grid */}
        <div className="columns-2 md:columns-3 gap-3 space-y-3">
          {galleryImages.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.06}>
              <button
                className="break-inside-avoid w-full relative overflow-hidden group focus-visible:ring-2 focus-visible:ring-terracotta block"
                onClick={() => setLightbox(i)}
                aria-label={`Open ${img.alt} in lightbox`}
              >
                <div
                  className={`relative overflow-hidden ${
                    i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width:768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors duration-300" />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 flex items-center justify-center p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            onClick={close}
            className="absolute top-5 right-5 text-cream/70 hover:text-cream"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>
          <div
            className="relative w-full max-w-3xl aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={galleryImages[lightbox].src}
              alt={galleryImages[lightbox].alt}
              fill
              className="object-contain"
              sizes="90vw"
            />
          </div>
          {/* Prev / Next */}
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream text-3xl font-light px-2"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => ((l ?? 0) - 1 + galleryImages.length) % galleryImages.length); }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream text-3xl font-light px-2"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => ((l ?? 0) + 1) % galleryImages.length); }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
