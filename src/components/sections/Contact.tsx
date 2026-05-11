"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight } from "@/lib/animations/variants";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4200);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-[#071419]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,102,143,0.24),transparent_34rem)]" />
      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-foam/8" />
      <div className="noise-overlay" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            className="flex flex-col justify-between gap-14"
          >
            <div>
              <span className="section-kicker">Launch Protocol</span>
              <h2 className="mt-5 max-w-4xl text-[clamp(3rem,8vw,8.5rem)] font-semibold leading-[0.9] text-foam">
                Prepare the next system.
              </h2>
            </div>
            <div className="grid max-w-2xl gap-6 text-foam/64 sm:grid-cols-2">
              <p className="text-lg leading-8">
                Bring the problem. We will map the architecture, product path, and delivery cadence.
              </p>
              <div className="space-y-3 text-sm">
                <p>dev@kodastra.com</p>
                <p>+63 936 978 5395</p>
                <p>Angeles City, Philippines</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px" }}
            onSubmit={handleSubmit}
            className="liquid-panel rounded-[8px] p-5 md:p-7"
          >
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm text-foam/64">
                Name
                <input
                  required
                  name="name"
                  className="min-h-12 rounded-[6px] border border-foam/12 bg-black/18 px-4 text-foam outline-none transition placeholder:text-foam/28 focus:border-foam/32"
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-2 text-sm text-foam/64">
                Email
                <input
                  required
                  type="email"
                  name="email"
                  className="min-h-12 rounded-[6px] border border-foam/12 bg-black/18 px-4 text-foam outline-none transition placeholder:text-foam/28 focus:border-foam/32"
                  placeholder="you@company.com"
                />
              </label>
              <label className="grid gap-2 text-sm text-foam/64">
                System type
                <select
                  name="system"
                  className="min-h-12 rounded-[6px] border border-foam/12 bg-[#071419] px-4 text-foam outline-none transition focus:border-foam/32"
                >
                  <option>AI system</option>
                  <option>Web platform</option>
                  <option>Web3 product</option>
                  <option>Internal operations tool</option>
                </select>
              </label>
              <label className="grid gap-2 text-sm text-foam/64">
                Brief
                <textarea
                  required
                  name="brief"
                  rows={5}
                  className="rounded-[6px] border border-foam/12 bg-black/18 px-4 py-3 text-foam outline-none transition placeholder:text-foam/28 focus:border-foam/32"
                  placeholder="Tell us what you are building."
                />
              </label>
            </div>

            <button className="mt-5 min-h-12 w-full rounded-full bg-foam px-6 text-sm font-semibold text-[#171717] transition hover:bg-white">
              {submitted ? "Transmission Received" : "Begin Conversation"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
