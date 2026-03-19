"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations/variants";
import Image from "next/image";

const techCategories = [
  {
    title: "AI & Machine Learning",
    techs: [
      { name: "TensorFlow", icon: "/images/tech/tensorflow.svg" },
      { name: "PyTorch", icon: "/images/tech/pytorch.svg" },
      { name: "OpenAI", icon: "/images/tech/openai.svg" },
      { name: "Hugging Face", icon: "/images/tech/huggingface.png" },
    ],
  },
  {
    title: "Frontend",
    techs: [
      { name: "React", icon: "/images/tech/react.svg" },
      { name: "Next.js", icon: "/images/tech/nextjs.svg" },
      { name: "TypeScript", icon: "/images/tech/typescript.svg" },
      { name: "Tailwind CSS", icon: "/images/tech/tailwind.svg" },
    ],
  },
  {
    title: "Backend",
    techs: [
      { name: "Node.js", icon: "/images/tech/nodejs.svg" },
      { name: "Python", icon: "/images/tech/python.svg" },
      { name: "Go", icon: "/images/tech/go.svg" },
      { name: "GraphQL", icon: "/images/tech/graphql.svg" },
    ],
  },
  {
    title: "Cloud & DevOps",
    techs: [
      { name: "AWS", icon: "/images/tech/aws.svg" },
      { name: "Docker", icon: "/images/tech/docker.svg" },
      { name: "Kubernetes", icon: "/images/tech/kubernetes.svg" },
      { name: "GitHub Actions", icon: "/images/tech/github.svg" },
    ],
  },
];

export default function Technologies() {
  return (
    <section id="technologies" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-blue/80 font-medium">
            Tech Stack
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-gradient">
            Technologies
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-silver/50 text-lg">
            Modern tools and frameworks we use to build exceptional products
          </p>
        </motion.div>

        {/* Tech Categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {techCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
              className="glass-card rounded-2xl p-8"
            >
              <h3 className="text-lg font-semibold text-white mb-6">{category.title}</h3>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              >
                {category.techs.map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={staggerItem}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="flex flex-col items-center gap-3 p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.04] hover:border-white/[0.08] transition-all cursor-default"
                  >
                    <div className="relative w-10 h-10">
                      <Image
                        src={tech.icon}
                        alt={tech.name}
                        fill
                        className="object-contain opacity-70 group-hover:opacity-100"
                      />
                    </div>
                    <span className="text-xs text-silver/60 text-center">{tech.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
