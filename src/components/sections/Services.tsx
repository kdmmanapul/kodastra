"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations/variants";

const services = [
  {
    title: "AI Systems",
    metric: "01",
    description: "Applied AI workflows, agentic tools, copilots, retrieval systems, and model integrations tuned for real operations.",
  },
  {
    title: "Web Platforms",
    metric: "02",
    description: "Fast, polished applications with enterprise-grade frontend architecture, APIs, dashboards, and data flows.",
  },
  {
    title: "System Integration",
    metric: "03",
    description: "Connected infrastructure across payments, CRMs, cloud services, automations, internal tools, and analytics.",
  },
  {
    title: "Web3 Engineering",
    metric: "04",
    description: "Blockchain interfaces, smart contract integrations, indexing systems, and production-grade wallet experiences.",
  },
  {
    title: "Product Design",
    metric: "05",
    description: "Interface systems, UX strategy, prototypes, and premium visual direction for products that need to inspire trust.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden bg-[#071419]">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -right-24 top-20 h-[30rem] w-[30rem] rounded-full border border-foam/8" />
      <div className="absolute bottom-0 left-0 h-64 w-full bg-gradient-to-t from-[#171717] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="grid gap-8 md:grid-cols-[0.55fr_1fr]"
        >
          <div>
            <span className="section-kicker">Our Services</span>
            <h2 className="mt-4 text-5xl font-semibold leading-none text-foam md:text-7xl">
              What we do.
            </h2>
          </div>
          <p className="max-w-2xl text-lg leading-8 text-foam/62 md:justify-self-end">
            We craft intelligent software and AI-powered systems designed to move your business forward with elegance, clarity, and technical confidence.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 grid gap-px overflow-hidden rounded-[8px] border border-foam/10 bg-foam/10 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              variants={staggerItem}
              className={`group min-h-[19rem] bg-[#081418]/92 p-7 transition duration-500 hover:bg-[#0c2027] md:p-8 ${
                index === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-6">
                <span className="text-sm text-ocean">{service.metric}</span>
                <span className="h-10 w-10 rounded-full border border-foam/16 transition group-hover:border-foam/38" />
              </div>
              <h3 className="mt-16 text-3xl font-semibold text-foam">{service.title}</h3>
              <p className="mt-5 max-w-sm text-sm leading-6 text-foam/58">{service.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
