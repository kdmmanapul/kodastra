"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations/variants";

const services = [
  {
    title: "AI Solutions",
    description:
      "Integrate intelligent AI capabilities into your existing platforms. From chatbots to predictive analytics and machine learning pipelines.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M12 2a4 4 0 0 1 4 4v1a1 1 0 0 0 1 1h1a4 4 0 0 1 0 8h-1a1 1 0 0 0-1 1v1a4 4 0 0 1-8 0v-1a1 1 0 0 0-1-1H6a4 4 0 0 1 0-8h1a1 1 0 0 0 1-1V6a4 4 0 0 1 4-4z" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
    gradient: "from-purple-500/20 to-blue-500/20",
    borderGlow: "hover:shadow-purple-500/10",
  },
  {
    title: "Web Applications",
    description:
      "Full-stack web applications built with modern frameworks. Responsive, fast, and scalable solutions tailored to your business needs.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <rect x="2" y="3" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 21h8M12 17v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gradient: "from-blue-500/20 to-cyan-500/20",
    borderGlow: "hover:shadow-blue-500/10",
  },
  {
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps with native performance. Built with React Native and Flutter for iOS and Android deployment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <rect x="5" y="2" width="14" height="20" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 18h.01" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gradient: "from-cyan-500/20 to-teal-500/20",
    borderGlow: "hover:shadow-cyan-500/10",
  },
  {
    title: "Custom Software",
    description:
      "Enterprise-grade software solutions designed for your specific workflows. APIs, microservices, and system integrations.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gradient: "from-indigo-500/20 to-purple-500/20",
    borderGlow: "hover:shadow-indigo-500/10",
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered design that converts. Wireframes, prototypes, and polished interfaces that deliver exceptional user experiences.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gradient: "from-pink-500/20 to-rose-500/20",
    borderGlow: "hover:shadow-pink-500/10",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Scalable cloud infrastructure and CI/CD pipelines. AWS, GCP, and Azure deployments with monitoring and automation.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-7 h-7">
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    gradient: "from-orange-500/20 to-amber-500/20",
    borderGlow: "hover:shadow-orange-500/10",
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-grid opacity-30" />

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
            What We Do
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-gradient">
            Our Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-silver/50 text-lg">
            End-to-end development services to bring your vision to life
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={staggerItem}
              className={`glass-card rounded-2xl p-8 group cursor-default hover:shadow-xl ${service.borderGlow} transition-all duration-300`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gradient-purple transition-colors">
                {service.title}
              </h3>
              <p className="text-silver/50 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
