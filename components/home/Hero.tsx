"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";

import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import AnimatedText from "../AnimatedText";

const socialLinks = [
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
  { label: "Twitter", Icon: Twitter },
  { label: "GitHub", Icon: Github },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      />
      <div className="absolute z-999 right-15 top-1/2">
        {socialLinks.map(({ label, Icon }) => (
          <a
            className="grid mb-2 size-9 place-items-center rounded-full bg-neutral-800 transition-colors hover:bg-accent"
            key={label}
            href="#contact"
            aria-label={label}
          >
            <Icon size={16} />
          </a>
        ))}
      </div>

      <div className="absolute inset-0 bg-linear-to-r from-black via-black/30 to-black/10" />

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 md:px-12 lg:px-16">
        <div className="max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-lg font-bold tracking-wide md:text-xl"
          >
            HELLO
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Kamrul Islam
          </motion.h1>

          <AnimatedText />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-8 max-w-2xl text-base leading-8 text-gray-400 md:text-lg"
          >
            A passionate developer who loves building modern, responsive, and
            user-friendly web applications. I transform creative ideas into
            meaningful digital experiences through clean code and innovative
            design.
          </motion.p>

          <motion.a
            href="#portfolio"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-5 font-bold text-white transition-colors hover:bg-accent/90"
          >
            View Portfolio
            <ArrowRight size={20} />
          </motion.a>
        </div>
        <a
          className="absolute bottom-7 left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-neutral-600"
          href="#about"
          aria-label="Scroll to About"
        >
          <ArrowDown size={14} />
        </a>
      </div>

      <div className="absolute bottom-0 left-0 h-32 w-full bg-linear-to-t from-black to-transparent" />
    </section>
  );
}
