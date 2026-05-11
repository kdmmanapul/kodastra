"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight } from "@/lib/animations/variants";

const ArchitectureField = dynamic(() => import("@/components/three/ArchitectureField"), {
  ssr: false,
});

const layers = [
  ["01", "Interface Layer", "Next.js, React, TypeScript, design systems, dashboards, portals"],
  ["02", "Intelligence Layer", "OpenAI, retrieval, classification, workflow agents, prediction models"],
  ["03", "Service Layer", "Node.js, Python, APIs, integrations, message queues, background workers"],
  ["04", "Infrastructure Layer", "AWS, containers, CI/CD, monitoring, observability, security controls"],
];

export default function Technologies() {
  return (
    <section id="technologies" className="section-padding relative overflow-hidden bg-[#071419]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(0,102,143,0.22),transparent_36rem)]" />
      <div className="noise-overlay" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-center">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
          >
            <span className="section-kicker">System Architecture</span>
            <h2 className="mt-5 text-5xl font-semibold leading-none text-foam md:text-7xl">
              Connected by design.
            </h2>
            <p className="mt-7 max-w-xl text-lg leading-8 text-foam/64">
              We plan products as systems, not screens. Every interface, model, service, and deployment path is shaped to support the next layer.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="relative min-h-[29rem] overflow-hidden rounded-[8px] border border-foam/10 bg-[#081418]"
          >
            <ArchitectureField />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(7,20,25,0.84)_78%)]" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-foam/10 pt-4 text-xs text-foam/48">
              <span>NODE MAP</span>
              <span>KODASTRA SYSTEMS</span>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[8px] border border-foam/10 bg-foam/10 md:grid-cols-2 lg:grid-cols-4">
          {layers.map(([number, title, description]) => (
            <article key={title} className="bg-[#081418]/92 p-6">
              <span className="text-sm text-ocean">{number}</span>
              <h3 className="mt-10 text-xl font-semibold text-foam">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-foam/56">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
