"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations/variants";
import Image from "next/image";

const categories = ["All", "AI", "Web App", "Mobile", "Software"];

const projects = [
  {
    title: "AI Customer Support Platform",
    description: "Intelligent chatbot system with NLP for automated customer support and ticket routing.",
    category: "AI",
    tags: ["Python", "OpenAI", "React", "Node.js"],
    image: "/images/projects/project1.png",
    color: "from-purple-500/20 to-blue-500/20",
  },
  {
    title: "E-Commerce Analytics Dashboard",
    description: "Real-time analytics platform with predictive insights for online retail businesses.",
    category: "Web App",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Chart.js"],
    image: "/images/projects/project2.png",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "HealthTech Mobile App",
    description: "Cross-platform health tracking app with wearable device integration and AI recommendations.",
    category: "Mobile",
    tags: ["React Native", "Firebase", "TensorFlow Lite"],
    image: "/images/projects/project3.png",
    color: "from-cyan-500/20 to-teal-500/20",
  },
  {
    title: "Supply Chain Management System",
    description: "End-to-end logistics platform with real-time tracking and inventory optimization.",
    category: "Software",
    tags: ["Java", "Spring Boot", "Redis", "Kafka"],
    image: "/images/projects/project4.png",
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    title: "AI Content Generator",
    description: "Multi-modal content generation tool for marketing teams with brand voice training.",
    category: "AI",
    tags: ["Python", "LangChain", "Next.js", "AWS"],
    image: "/images/projects/project5.png",
    color: "from-pink-500/20 to-purple-500/20",
  },
  {
    title: "FinTech Trading Platform",
    description: "High-performance trading interface with real-time market data and algorithmic strategies.",
    category: "Web App",
    tags: ["React", "Go", "WebSocket", "PostgreSQL"],
    image: "/images/projects/project6.png",
    color: "from-amber-500/20 to-orange-500/20",
  },
];

export default function Work() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="work" className="section-padding relative">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-12"
        >
          <span className="text-sm uppercase tracking-widest text-blue/80 font-medium">
            Portfolio
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-gradient">
            Our Work
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-silver/50 text-lg">
            A selection of projects we&apos;ve delivered for our clients
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-gradient-to-r from-[#3a1c71] to-[#4776e6] text-white shadow-lg shadow-purple-500/20"
                  : "border border-white/10 text-silver/50 hover:text-silver hover:border-white/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                variants={staggerItem}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/50 backdrop-blur-sm text-white border border-white/10">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gradient-purple transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-silver/50 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-xs bg-white/5 text-silver/60 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
