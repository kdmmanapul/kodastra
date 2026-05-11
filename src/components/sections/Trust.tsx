"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeInUp } from "@/lib/animations/variants";

const partners = ["Aster", "Nautic", "Flowmetric", "Helio", "Northstar", "Vanta"];

export default function Trust() {
  return (
    <section id="trust" className="section-padding relative overflow-hidden bg-[#171717]">
      <Image
        src="/images/brand/clients.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-28 grayscale"
      />
      <div className="absolute inset-0 bg-[#071419]/78" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_20%,rgba(244,244,244,0.12),transparent_24rem)]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="max-w-2xl"
        >
          <span className="text-sm text-foam/64">Our Clients</span>
          <h2 className="mt-5 text-5xl font-semibold leading-tight text-foam md:text-7xl">
            Trusted by teams building beyond the ordinary.
          </h2>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          custom={0.18}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[8px] border border-foam/12 bg-foam/12 md:grid-cols-3 lg:w-3/4"
        >
          {partners.map((partner) => (
            <div key={partner} className="flex h-28 items-center justify-center bg-[#071419]/74 px-5 text-sm font-semibold uppercase text-foam/66 tracking-[0.18em]">
              {partner}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
