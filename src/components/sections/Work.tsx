"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { fadeInLeft, fadeInRight, fadeInUp } from "@/lib/animations/variants";

const work = [
  {
    name: "NixtNode",
    type: "Web3 Infrastructure",
    year: "2026",
    description: "A command-grade analytics and infrastructure layer for operators making faster blockchain decisions.",
    image: "/images/projects/project1.png",
    tags: ["React", "Node.js", "AI Signals"],
  },
  {
    name: "Flowmetric",
    type: "AI Operations",
    year: "2026",
    description: "A decision engine that turns live operational data into forecasts, alerts, and executive-level visibility.",
    image: "/images/projects/project2.png",
    tags: ["Next.js", "OpenAI", "Data"],
  },
];

export default function Work() {
  return (
    <section id="work" className="section-padding relative overflow-hidden bg-[#171717]">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#071419] to-transparent" />
      <div className="absolute right-0 top-28 h-[36rem] w-[36rem] rounded-full bg-ocean/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          className="max-w-3xl"
        >
          <span className="section-kicker">Featured Work</span>
          <h2 className="mt-4 text-5xl font-semibold leading-none text-foam md:text-7xl">
            Real results. Real transformation.
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.86fr_1fr] lg:items-end">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative min-h-[31rem] overflow-hidden rounded-[8px] border border-foam/10 bg-foam"
          >
            <Image
              src="/images/brand/case-studies.png"
              alt="Kodastra case study visual"
              fill
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-5"
          >
            {work.map((project, index) => (
              <article
                key={project.name}
                className={`grid gap-5 rounded-[8px] border border-foam/10 p-5 md:grid-cols-[13rem_1fr] md:p-6 ${
                  index === 0 ? "bg-foam text-[#171717]" : "bg-[#071419] text-foam"
                }`}
              >
                <div className="relative min-h-44 overflow-hidden rounded-[6px] bg-[#0b171b]">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="13rem"
                    className="object-cover opacity-80 saturate-50"
                  />
                </div>
                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-sm opacity-60">
                      <span>{project.type}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="mt-5 text-3xl font-semibold">{project.name}</h3>
                    <p className={`mt-4 text-sm leading-6 ${index === 0 ? "text-[#171717]/66" : "text-foam/60"}`}>
                      {project.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-1 text-xs ${
                          index === 0 ? "border-[#171717]/18 text-[#171717]/72" : "border-foam/14 text-foam/62"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
