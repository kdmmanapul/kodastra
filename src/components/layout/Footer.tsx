"use client";

import Image from "next/image";

const links = ["About", "Services", "Work", "Systems", "Contact"];

export default function Footer() {
  return (
    <footer className="relative border-t border-foam/8 bg-[#171717]">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="relative h-8 w-8 overflow-hidden rounded-full">
              <Image src="/images/logo.png" alt="Kodastra" fill sizes="32px" className="object-cover" />
            </span>
            <span className="text-sm font-semibold uppercase text-foam tracking-[0.28em]">Kodastra</span>
          </div>

          <div className="flex flex-wrap gap-5 text-sm text-foam/52">
            {links.map((link) => (
              <span key={link}>{link}</span>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-foam/8 pt-6 text-sm text-foam/38 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} Kodastra. Intelligent systems studio.</p>
          <p>Deep sea blue / Midnight black / Foam white</p>
        </div>
      </div>
    </footer>
  );
}
