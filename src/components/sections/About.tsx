"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeInLeft, fadeInRight, fadeInUp } from "@/lib/animations/variants";

const principles = [
  ["01", "Precision", "Every build is mapped around outcomes, maintainability, and operational clarity."],
  ["02", "Intelligence", "We use AI where it improves decisions, automates work, or compounds product value."],
  ["03", "Calm Execution", "Small senior teams, clear communication, and measured delivery from first brief to launch."],
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden bg-[#171717]">
      <div className="absolute left-1/2 top-16 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-ocean/12 blur-[120px]" />
      <div className="noise-overlay" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="grid gap-12 lg:grid-cols-[0.68fr_1fr]"
        >
          <div>
            <span className="section-kicker">About Kodastra</span>
            <h2 className="mt-5 text-[clamp(2.7rem,7vw,7.2rem)] font-semibold leading-[0.92] text-foam">
              Serious systems, precisely directed.
            </h2>
          </div>
          <div className="max-w-2xl justify-self-end pt-2 text-lg leading-8 text-foam/66">
            <p>
              Kodastra is an AI and software engineering studio for founders and operators who need products that feel inevitable: useful, beautiful, resilient, and built with technical discipline.
            </p>
            <p className="mt-6">
              We work where strategy meets execution: architecture, interface design, cloud systems, automation, and applied AI. The result is not noise. It is a precise digital vessel for your next move.
            </p>
          </div>
        </motion.div>

        <div className="mt-20 grid gap-6 lg:grid-cols-[1fr_0.72fr]">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative min-h-[26rem] overflow-hidden rounded-[8px] border border-foam/10 bg-[#071419]"
          >
            <Image
              src="/images/brand/title-page.jpg"
              alt="Kodastra oceanic brand atmosphere"
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover opacity-76"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071419]/88 via-[#071419]/42 to-transparent" />
            <div className="absolute bottom-0 left-0 max-w-lg p-7 md:p-10">
              <p className="text-sm text-foam/58">Operating philosophy</p>
              <p className="mt-3 text-3xl font-medium leading-tight text-foam md:text-5xl">
                Build with restraint. Launch with force.
              </p>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid content-between gap-4 rounded-[8px] border border-foam/10 bg-foam p-6 text-[#171717] md:p-8"
          >
            {principles.map(([number, title, description]) => (
              <div key={title} className="grid grid-cols-[3rem_1fr] gap-4 border-b border-[#171717]/12 pb-6 last:border-b-0 last:pb-0">
                <span className="text-sm text-ocean">{number}</span>
                <div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#171717]/66">{description}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
