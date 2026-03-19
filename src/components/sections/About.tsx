"use client";

import { useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight } from "@/lib/animations/variants";
import { useEffect } from "react";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, { duration: 2, ease: "easeOut" });
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = v + suffix;
      }
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

const stats = [
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 30, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

const values = [
  {
    title: "Innovation First",
    description: "We leverage the latest technologies including AI and machine learning to deliver cutting-edge solutions.",
  },
  {
    title: "Client Partnership",
    description: "We work as an extension of your team, deeply understanding your goals and challenges.",
  },
  {
    title: "Quality Driven",
    description: "Every line of code is crafted with care, ensuring performance, scalability, and maintainability.",
  },
  {
    title: "Agile Delivery",
    description: "Iterative development with transparent communication, delivering value at every sprint.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-20"
        >
          <span className="text-sm uppercase tracking-widest text-blue/80 font-medium">
            Who We Are
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-gradient">
            About Kodastra
          </h2>
        </motion.div>

        {/* Story + Values */}
        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Story */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <h3 className="text-3xl font-bold text-white mb-6">Our Story</h3>
            <p className="text-silver/60 leading-relaxed mb-4">
              Founded in 2022 in the Philippines, Kodastra was born from a passion for building
              exceptional software. We started as a small team of developers who believed that
              every business deserves access to world-class technology.
            </p>
            <p className="text-silver/60 leading-relaxed mb-4">
              Today, we help startups and enterprises transform their ideas into digital
              reality. Our expertise spans AI integration, web applications, mobile development,
              and custom software solutions.
            </p>
            <p className="text-silver/60 leading-relaxed">
              We don&apos;t just write code &mdash; we craft digital experiences that drive growth
              and empower businesses to thrive in the modern landscape.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-xl p-6 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple/30 to-blue/30 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-white font-bold text-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                    <p className="text-silver/50 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-gradient-purple mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-silver/50 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
