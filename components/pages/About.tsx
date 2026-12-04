"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Database,
  Menu,
  PanelsTopLeft,
  ServerCog,
  X,
} from "lucide-react";
import Footer from "../layout/Footer";
import ButtonLink from "../layout/ButtonLink";
import Reveal from "../layout/Reveal";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#portfolio" },
  { label: "Contact", href: "/#contact" },
];

const focusAreas = [
  {
    icon: PanelsTopLeft,
    title: "Frontend",
    description:
      "Responsive, accessible interfaces with clear visual hierarchy and thoughtful details.",
    tools: "React · Next.js · TypeScript · Tailwind CSS",
  },
  {
    icon: ServerCog,
    title: "Backend",
    description:
      "Practical server-side features, API routes, and authentication that support real products.",
    tools: "Node.js · Express · REST APIs",
  },
  {
    icon: Database,
    title: "Data",
    description:
      "Structured data models and reliable connections between the interface and the database.",
    tools: "MongoDB · Mongoose",
  },
];

export default function About() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <main className="min-h-screen bg-black text-white">
      <motion.header
        className="sticky top-0 z-50 border-b border-neutral-800/80 bg-black/90 backdrop-blur-xl"
        initial={reduceMotion ? false : { y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <div className="mx-auto flex h-[68px] w-[calc(100%-36px)] max-w-6xl items-center justify-between sm:h-[76px] sm:w-[calc(100%-48px)]">
          <Link
            href="/"
            aria-label="Kamrul Islam home"
            className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight"
          >
            <Image
              src="/logo.png"
              alt="Kamrul Islam"
              width={40}
              height={40}
              priority
              className="size-8 shrink-0 sm:size-10"
            />
            <span className="text-accent">Kamrul</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => (
              <Link
                className={`rounded-full px-4 py-2 text-sm transition-colors hover:text-accent ${
                  item.label === "About"
                    ? "bg-white/5 text-accent"
                    : "text-neutral-300"
                }`}
                href={item.href}
                key={item.label}
                aria-current={item.label === "About" ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            className="hidden items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5 lg:inline-flex"
            href="/#contact"
          >
            Let&apos;s talk <ArrowUpRight size={14} />
          </Link>
          <button
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-full border border-neutral-700 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              className="grid overflow-hidden border-t border-neutral-800 bg-neutral-950 px-[18px] pb-4 lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.22 }}
            >
              {navigation.map((item) => (
                <Link
                  className={`border-b border-neutral-800 py-3 text-sm ${
                    item.label === "About" ? "text-accent" : "text-neutral-300"
                  }`}
                  href={item.href}
                  key={item.label}
                  aria-current={item.label === "About" ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <div className="mx-auto w-[calc(100%-36px)] max-w-6xl sm:w-[calc(100%-48px)]">
        <section className="grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1.05fr_0.75fr] md:gap-16 lg:gap-24 lg:py-24">
          <Reveal>
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-500">
              <span className="mr-3 text-accent">01</span> About me
            </p>
            <h1 className="max-w-3xl text-[clamp(3rem,8vw,6.6rem)] font-bold leading-[0.94] tracking-[-0.06em]">
              Curious by nature.
              <br />
              <span className="font-medium text-accent">Builder by practice.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg sm:leading-8">
              I&apos;m Kamrul, a web developer who turns ideas into thoughtful,
              useful digital experiences. I care about how a product works and
              how it feels to use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/#portfolio">
                Explore my work <ArrowUpRight size={15} />
              </ButtonLink>
              <ButtonLink
                href="mailto:kamrulislam.code@gmail.com"
                variant="secondary"
              >
                Get in touch <ArrowDownRight size={15} />
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative aspect-[4/4.5] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
              <Image
                src="/kamrul.png"
                alt="Portrait of Kamrul Islam"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 36vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xl font-semibold">Kamrul Islam</p>
                  <p className="mt-1 text-sm text-neutral-300">
                    Full-stack developer in progress
                  </p>
                </div>
                <span className="mb-1 size-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_16px_var(--color-accent)]" />
              </div>
            </div>
          </Reveal>
        </section>

        <Reveal>
          <section className="grid gap-8 border-t border-neutral-800 py-14 sm:py-16 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
                02 / The story so far
              </p>
              <h2 className="max-w-sm text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Turning curiosity into things people can use.
              </h2>
            </div>
            <div className="space-y-5 text-sm leading-7 text-neutral-400 sm:text-base sm:leading-8">
              <p>
                I began with the building blocks of the web: HTML, CSS, and
                JavaScript. That curiosity grew into a love for creating
                complete interfaces with React, Next.js, TypeScript, and
                Tailwind CSS.
              </p>
              <p>
                Building projects has taught me to think beyond the screen.
                I&apos;m learning how APIs, databases, and authentication fit
                together, while practicing the small decisions that make
                software easier to understand, use, and maintain.
              </p>
              <p>
                I bring patience and curiosity to the work, welcome feedback,
                and enjoy turning a complex problem into a set of clear next
                steps. Away from the keyboard, you&apos;ll usually find me
                playing football or exploring a new idea.
              </p>
            </div>
          </section>
        </Reveal>

        <section className="border-t border-neutral-800 py-14 sm:py-16">
          <Reveal className="mb-8 sm:mb-10">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
              03 / What I&apos;m working with
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              A growing, practical toolkit.
            </h2>
          </Reveal>
          <div className="grid gap-3 md:grid-cols-3">
            {focusAreas.map(({ icon: Icon, title, description, tools }, index) => (
              <Reveal
                className="rounded-xl border border-neutral-800 bg-neutral-950 p-5 transition-colors hover:border-accent/50 sm:p-6"
                delay={index * 0.08}
                key={title}
              >
                <Icon className="mb-6 text-accent" size={22} strokeWidth={1.6} />
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 min-h-20 text-sm leading-6 text-neutral-400">
                  {description}
                </p>
                <p className="mt-5 border-t border-neutral-800 pt-4 text-xs leading-5 text-neutral-500">
                  {tools}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <section className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-neutral-800 bg-neutral-950 p-6 sm:mb-20 sm:p-9 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-accent">
                Have a project in mind?
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Let&apos;s make something useful.
              </h2>
            </div>
            <ButtonLink href="/#contact" className="shrink-0">
              Start a conversation <ArrowUpRight size={15} />
            </ButtonLink>
          </section>
        </Reveal>
      </div>
      <Footer />
    </main>
  );
}
