import { farm } from "@/lib/farm";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/60 py-14">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          {/* Wordmark */}
          <div>
            <p className="font-display text-2xl tracking-[0.14em] text-cream mb-3">
              {farm.wordmark}
            </p>
            {/* One Caveat handwritten accent — used only here */}
            <p className="font-hand text-xl text-wheat/80 leading-none">
              — with love, the Honolu family
            </p>
          </div>

          {/* Contact */}
          <div className="text-[0.84rem] space-y-1.5 text-right">
            {farm.phone !== "[FILL]" && (
              <p>
                <a href={`tel:${farm.phone}`} className="hover:text-cream transition-colors">
                  {farm.phone}
                </a>
              </p>
            )}
            {farm.instagram && farm.instagram !== "[FILL]" && (
              <p>
                <a
                  href={`https://instagram.com/${farm.instagram.replace("@", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream transition-colors"
                >
                  {farm.instagram}
                </a>
              </p>
            )}
            <p className="text-cream/35">{farm.address.display}</p>
          </div>
        </div>

        <div className="wheat-line mb-8 opacity-20" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[0.75rem]">
          <p className="text-cream/30">
            © {new Date().getFullYear()} Honolu Experience. All rights reserved.
          </p>
          <p className="text-cream/25">
            Site by{" "}
            <a
              href="mailto:sreerajh52@gmail.com"
              className="hover:text-cream/50 transition-colors"
            >
              Sreeraj H
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
