"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { navbarVariants, slideInFromLeft } from "@/lib/animations/variants";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Systems", href: "#technologies" },
  { label: "Trust", href: "#trust" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const sections = ["home", ...navLinks.map((link) => link.href.slice(1)), "contact"];
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <motion.nav
      variants={navbarVariants}
      animate={scrolled ? "scrolled" : "top"}
      transition={{ duration: 0.35 }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-foam/8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        <motion.button
          onClick={() => scrollTo("#home")}
          className="flex items-center gap-3"
          whileHover={{ opacity: 0.86 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-full">
            <Image src="/images/logo.png" alt="Kodastra" fill sizes="32px" className="object-cover" priority />
          </span>
          <span className="text-sm font-semibold uppercase text-foam tracking-[0.28em]">
            Kodastra
          </span>
        </motion.button>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = activeSection === link.href.slice(1);
            return (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="relative px-4 py-2 text-sm text-foam/58 transition hover:text-foam"
              >
                <span className={active ? "text-foam" : ""}>{link.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-4 bottom-0 h-px bg-foam/70"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => scrollTo("#contact")}
          className="hidden min-h-10 items-center rounded-full border border-foam/15 px-5 text-sm font-medium text-foam/78 transition hover:border-foam/32 hover:bg-foam/6 lg:inline-flex"
        >
          Initiate
        </button>

        <button
          onClick={() => setMobileOpen((open) => !open)}
          className="grid h-10 w-10 place-items-center rounded-full border border-foam/12 outline-none transition focus-visible:border-foam/40 lg:hidden"
          aria-label="Toggle menu"
        >
          <span className="relative h-4 w-5">
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="absolute left-0 top-0 h-px w-5 bg-foam"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="absolute left-0 top-2 h-px w-5 bg-foam"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="absolute bottom-0 left-0 h-px w-5 bg-foam"
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            variants={slideInFromLeft}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ backgroundColor: "#071419" }}
            className="absolute left-0 right-0 top-full z-[999] h-[calc(100svh-73px)] isolate px-6 lg:hidden"
          >
            <div className="flex h-full flex-col justify-start gap-5 pt-10">
              {[{ label: "Home", href: "#home" }, ...navLinks, { label: "Contact", href: "#contact" }].map((link, index) => (
                <motion.button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.055 }}
                  className="text-left text-3xl font-medium text-foam"
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
