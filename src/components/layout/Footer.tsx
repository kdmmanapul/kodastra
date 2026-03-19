"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const footerLinks = {
  Services: [
    "AI Solutions",
    "Web Applications",
    "Mobile Development",
    "Custom Software",
    "UI/UX Design",
    "Cloud & DevOps",
  ],
  Company: ["About Us", "Our Work", "Technologies", "Careers", "Blog"],
  Connect: ["dev@kodastra.com", "+63 936 978 5395", "Angeles City, Philippines"],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                <Image src="/images/logo.png" alt="Kodastra" fill className="object-cover" />
              </div>
              <span className="text-lg font-bold tracking-wider uppercase text-gradient">
                Kodastra
              </span>
            </div>
            <p className="text-silver/40 text-sm leading-relaxed mb-6">
              Transforming ideas into digital reality. AI-powered software agency
              delivering cutting-edge solutions for startups and enterprises.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {["LinkedIn", "GitHub", "Twitter"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -2 }}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-silver/40 hover:text-silver hover:border-white/10 transition-all"
                >
                  <span className="text-xs">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-silver/40 hover:text-silver transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-silver/30">
            &copy; {new Date().getFullYear()} Kodastra. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-silver/30">
            <span className="hover:text-silver/50 cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="hover:text-silver/50 cursor-pointer transition-colors">
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
