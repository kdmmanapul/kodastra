"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { fadeInUp, fadeInDown } from "@/lib/animations/variants";

const OceanScene = dynamic(() => import("@/components/three/ParticleField"), {
  ssr: false,
});

export default function Hero() {
  const reducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden bg-[#071419]">
      <OceanScene />

      <div className="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_74%_34%,rgba(0,102,143,0.22),transparent_28rem),linear-gradient(90deg,rgba(23,23,23,0.92)_0%,rgba(23,23,23,0.72)_38%,rgba(23,23,23,0.18)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-[2] h-56 bg-gradient-to-t from-[#171717] to-transparent" />
      <div className="noise-overlay z-[2]" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pb-20 pt-28 md:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(320px,0.5fr)]">
          <div>
            <motion.div
              variants={fadeInDown}
              initial="hidden"
              animate="visible"
              custom={0.1}
              className="mb-6 flex items-center gap-4 text-sm text-foam/70"
            >
              <span className="h-px w-14 bg-foam/35" />
              <span>Intelligent systems for ambitious operators</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.2}
              className="max-w-5xl text-[clamp(3.25rem,8vw,7.55rem)] font-semibold leading-[0.9] text-foam"
            >
              Build the systems that move next.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.38}
              className="mt-6 max-w-2xl text-base leading-7 text-foam/68 md:text-xl md:leading-8"
            >
              Kodastra engineers premium AI, software, and Web3 platforms with the precision of a command system and the calm of open water.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              custom={0.54}
              className="mt-6 flex flex-col gap-3 sm:flex-row"
            >
              <button
                onClick={() => scrollTo("#contact")}
                className="group inline-flex min-h-12 items-center justify-center rounded-full border border-foam/20 bg-foam px-6 text-sm font-semibold text-[#171717] transition hover:bg-white"
              >
                Start a Build
                <span className="ml-3 transition-transform group-hover:translate-x-1">-&gt;</span>
              </button>
              <button
                onClick={() => scrollTo("#work")}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-foam/18 px-6 text-sm font-semibold text-foam/82 transition hover:border-foam/36 hover:bg-foam/6"
              >
                View Systems
              </button>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="liquid-panel relative hidden overflow-hidden rounded-[8px] p-5 lg:block"
          >
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-foam/10" />
            <div className="absolute -bottom-20 left-12 h-56 w-56 rounded-full border border-ocean/30" />
            <div className="relative grid gap-8">
              <div className="flex items-center justify-between text-xs text-foam/54">
                <span>KODASTRA COMMAND</span>
                <span>SEA-01</span>
              </div>
              <div>
                <p className="text-5xl font-medium leading-none text-gradient">00668F</p>
                <p className="mt-3 max-w-xs text-sm leading-6 text-foam/58">
                  Deep sea intelligence, metallic interfaces, and delivery discipline for serious product teams.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["AI", "Web", "Systems"].map((item) => (
                  <div key={item} className="rounded-[6px] border border-foam/10 bg-black/16 px-3 py-4 text-center text-sm text-foam/70">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
