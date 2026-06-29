"use client";
import { useEffect, useState } from "react";
import { farm } from "@/lib/farm";

const links = [
  { href: "#stay", label: "Stay" },
  { href: "#farm", label: "The Farm" },
  { href: "#table", label: "Table" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reserve", label: "Book" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/95 backdrop-blur-sm shadow-soft border-b border-charcoal/8"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-18">
        {/* Wordmark */}
        <a
          href="#"
          aria-label="Honolu — home"
          className="font-display text-xl tracking-[0.14em] text-charcoal font-normal"
        >
          {farm.wordmark}
        </a>

        {/* Nav links — desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link">
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#reserve"
          className="text-[0.68rem] tracking-[0.18em] uppercase font-medium text-terracotta border border-terracotta/60 px-4 py-2 hover:bg-terracotta hover:text-cream transition-colors duration-200"
        >
          Reserve
        </a>
      </div>
    </header>
  );
}
