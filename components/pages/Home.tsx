"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import AboutSection from "../home/AboutSection";
import Hero from "../home/Hero";
import Footer from "../layout/Footer";
import ExprienceSection from "../home/ExprienceSection";
import SkillsSection from "../home/SkillsSection";
import ProjectsSection from "../home/ProjectsSection";
import ResumeSection from "../home/ResumeSection";
import ContactSection from "../home/ContactSection";
import Image from "next/image";

const nav = [
  { label: "Home", href: "#home", section: "home" },
  { label: "About", href: "/about", section: "about" },
  { label: "Experience", href: "#experience", section: "experience" },
  { label: "Projects", href: "#portfolio", section: "portfolio" },
  { label: "Resume", href: "#resume", section: "resume" },
  { label: "Contact", href: "#contact", section: "contact" },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 110);
      const sections = nav.flatMap((item) => {
        const section = document.getElementById(item.section);
        return section ? [section] : [];
      });
      const current = sections.find(
        (section) => window.scrollY >= section.offsetTop - 180,
      );

      if (current) {
        const currentItem = nav.find((item) => item.section === current.id);
        if (currentItem) setActive(currentItem.label);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="min-h-screen bg-black text-white">
      <AnimatePresence>
        {scrolled && (
          <motion.header
            className="fixed left-0 top-0 z-50 w-full border-b border-neutral-800 bg-neutral-950/95 backdrop-blur-md"
            initial={{ y: -90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -90, opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mx-auto flex h-[76px] w-[calc(100%-48px)] max-w-[1280px] items-center justify-between gap-7 max-md:h-[66px] max-md:w-[calc(100%-34px)]">
              <a
                className="inline-flex items-center gap-2.5 text-[27px] font-extrabold tracking-tight max-md:text-[23px]"
                href="#home"
                onClick={closeMenu}
              >
                <span className="inline-block size-8 shrink-0 leading-[0.7] sm:size-10">
                  <Image
                    src="/logo.png"
                    alt="Kamrul Islam logo"
                    width={40}
                    height={40}
                    priority
                    className="size-full"
                  />
                </span>
                <span>Kamrul</span>
              </a>
              <nav className="hidden items-center gap-2 lg:flex">
                {nav.map((item) => (
                  <a
                    key={item.label}
                    className={`rounded px-3.5 py-3 font-semibold transition-colors hover:bg-accent/10 hover:text-accent ${
                      active === item.label ? "bg-accent/10 text-accent" : ""
                    }`}
                    href={item.href}
                    onClick={() => setActive(item.label)}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                className="hidden items-center gap-2 rounded-full bg-[linear-gradient(120deg,#ff0055_0%,#ff3d7f_55%,#ff7aa5_100%)] px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5 lg:inline-flex"
                href="#contact"
              >
                Let&apos;s talk <ArrowUpRight size={13} />
              </a>
              <button
                className="grid size-10 place-items-center rounded-full bg-neutral-800 lg:hidden"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
            <AnimatePresence>
              {menuOpen && (
                <motion.nav
                  className="grid overflow-hidden bg-neutral-950 px-5 pb-4 lg:hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                >
                  {nav.map((item) => (
                    <a
                      key={item.label}
                      className="border-b border-neutral-800 py-3 font-semibold"
                      href={item.href}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </a>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>
          </motion.header>
        )}
      </AnimatePresence>
      <Hero />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ResumeSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
