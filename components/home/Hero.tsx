"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Twitter,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "MERN Stack Developer",
];

const socialLinks: { label: string; Icon: LucideIcon }[] = [
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
  { label: "Twitter", Icon: Twitter },
  { label: "GitHub", Icon: Github },
];

function SocialButton({
  label,
  Icon,
  className = "",
}: {
  label: string;
  Icon: LucideIcon;
  className?: string;
}) {
  return (
    <a
      href="#contact"
      title={label}
      aria-label={label}
      className={`group grid place-items-center rounded-full border border-white/20 bg-white/[0.05] text-white/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent hover:text-white hover:shadow-[0_10px_28px_-10px_#ff0055] ${className}`}
    >
      <Icon
        size={17}
        strokeWidth={1.8}
        className="transition-transform duration-300 group-hover:scale-110"
      />
    </a>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-black text-white"
    >
      {/* Unchanged hero artwork */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero.png')",
        }}
      />

      {/* Readability overlays */}
      <div className="absolute inset-0 z-[1] bg-linear-to-r from-black via-black/45 to-black/15 lg:via-black/35 lg:to-black/10" />
      <div className="absolute inset-0 z-[1] bg-black/20 lg:bg-black/15" />

      <div className="relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1440px] flex-col px-6 pt-24 md:px-12 md:pt-28 lg:px-16">
        <div className="flex flex-1 flex-col justify-center pb-10">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.38em] text-white/55 sm:text-[12px]"
          >
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="mt-5 text-[clamp(3.25rem,7.2vw,6.75rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em]"
          >
            <span className="block">Kamrul</span>
            <span className="block">
              Islam<span className="text-accent">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="mt-6 max-w-xl text-sm leading-7 text-white/65 [text-shadow:0_1px_18px_rgba(0,0,0,0.35)] md:text-base md:leading-8"
          >
            Junior Developer with hands-on experience building responsive web
            applications using 5+ frontend technologies and the MERN stack,
            including React, Next.js, TypeScript, Node.js, and MongoDB. Seeking
            an opportunity to contribute to real-world projects, build scalable
            web solutions, and grow as a developer through practical experience
            and collaboration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="/cv.pdf"
              download="Kamrul-Islam-CV.pdf"
              aria-label="Download Kamrul Islam's CV as a PDF"
              className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-[linear-gradient(120deg,#ff0055_0%,#ff3d7f_55%,#ff7aa5_100%)] px-5 font-bold text-white shadow-[0_18px_45px_-18px_rgba(255,0,85,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_55px_-18px_rgba(255,0,85,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-6"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-20deg] bg-linear-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
              />
              <span className="relative grid size-8 shrink-0 place-items-center rounded-full bg-white/15">
                <Download size={15} strokeWidth={2.2} />
              </span>
              <span className="relative flex flex-col items-start leading-none">
                <span className="text-[14px] tracking-wide sm:text-sm">
                  Download CV
                </span>
              </span>
            </a>

            <a
              href="#portfolio"
              className="group inline-flex h-14 items-center gap-2 rounded-full border border-white/15 bg-white/[0.045] px-6 text-sm font-semibold text-white/80 backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              View work
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>

          {/* Mobile social row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
            className="mt-7 flex items-center gap-3 lg:hidden"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/35">
              Follow
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-white/20" />
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, Icon }) => (
                <SocialButton
                  key={label}
                  label={label}
                  Icon={Icon}
                  className="size-10"
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Space reserved for the oversized cut-out word */}
        <div
          aria-hidden="true"
          className="h-[clamp(4.5rem,16vw,19rem)] shrink-0"
        />
      </div>

      {/* Giant animated role marquee with portrait mask */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 z-3 select-none "
      >
        {/* Solid marquee outside the portrait */}
        <div className="hero-mask-inverse absolute inset-0 flex items-end overflow-hidden pb-0">
          <div className="hero-marquee w-full overflow-hidden">
            <div className="hero-marquee-track flex w-max items-center">
              {[0, 1].map((group) => (
                <div key={group} className="flex shrink-0 items-center">
                  {roles.map((role) => (
                    <span
                      key={`${group}-${role}`}
                      className="whitespace-nowrap text-[16vw] font-bold uppercase leading-[0.78] tracking-[-0.05em] text-[#f6f3eb]"
                    >
                      {role}
                      <span className="px-[3vw] text-[13vw] text-accent">
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Outline marquee over the portrait */}
        <div className="hero-mask-subject absolute inset-0 flex items-end overflow-hidden pb-0">
          <div className="hero-marquee w-full overflow-hidden">
            <div className="hero-marquee-track flex w-max items-center">
              {[0, 1].map((group) => (
                <div key={group} className="flex shrink-0 items-center">
                  {roles.map((role) => (
                    <span
                      key={`${group}-${role}`}
                      className="hero-word-outline whitespace-nowrap text-[16vw] font-bold uppercase leading-[0.78] tracking-[-0.05em]"
                    >
                      {role}
                      <span className="px-[3vw] text-[13vw] text-transparent [-webkit-text-stroke:1px_#ff0055]">
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Desktop social rail */}
      <motion.aside
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: "easeOut" }}
        className="absolute right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex xl:right-10"
      >
        <span className="rotate-180 text-[10px] font-semibold uppercase tracking-[0.42em] text-white/35 [writing-mode:vertical-rl]">
          Follow
        </span>
        <span
          aria-hidden="true"
          className="h-9 w-px bg-linear-to-b from-white/25 to-transparent"
        />
        {socialLinks.map(({ label, Icon }) => (
          <SocialButton
            key={label}
            label={label}
            Icon={Icon}
            className="size-10"
          />
        ))}
        <span
          aria-hidden="true"
          className="h-9 w-px bg-linear-to-t from-white/25 to-transparent"
        />
      </motion.aside>
    </section>
  );
}
