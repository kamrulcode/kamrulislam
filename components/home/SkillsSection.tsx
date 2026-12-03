"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Code2, Server, Sparkles, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiShadcnui,
  SiSwagger,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVscodium,
  SiWebflow,
} from "react-icons/si";
import { useReducedMotion } from "framer-motion";
import Reveal from "../layout/Reveal";

type Skill = {
  name: string;
  Icon: IconType;
  learning?: boolean;
};

type SkillGroup = {
  title: string;
  description: string;
  Icon: LucideIcon;
  skills: Skill[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description:
      "Turning designs and ideas into responsive, interactive experiences.",
    Icon: Code2,
    skills: [
      { name: "HTML5", Icon: SiHtml5 },
      { name: "CSS3", Icon: SiCss },
      { name: "JavaScript", Icon: SiJavascript },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
      { name: "shadcn/ui", Icon: SiShadcnui },
    ],
  },
  {
    title: "Backend",
    description:
      "Learning to build APIs and connect the parts behind the interface.",
    Icon: Server,
    skills: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "Express.js", Icon: SiExpress },
      { name: "MongoDB", Icon: SiMongodb },
      { name: "REST APIs", Icon: SiSwagger },
      {
        name: "Authentication",
        Icon: SiJsonwebtokens,
        learning: true,
      },
    ],
  },
  {
    title: "Tools & workflow",
    description:
      "Keeping projects organised, designs clear, and deployments moving.",
    Icon: Wrench,
    skills: [
      { name: "Git", Icon: SiGit },
      { name: "GitHub", Icon: SiGithub },
      { name: "Figma", Icon: SiFigma },
      { name: "Vercel", Icon: SiVercel },
      { name: "Webflow", Icon: SiWebflow },
      { name: "VS Code", Icon: SiVscodium },
      { name: "Python", Icon: SiPython, learning: true },
    ],
  },
];

const codeLines = [
  "const developer = {",
  '  name: "Kamrul Islam",',
  '  role: "Full-Stack Developer",',
  '  stack: ["React", "Next.js", "Node.js"],',
  '  learning: ["MongoDB", "Authentication"],',
  "  available: true,",
  "};",
];

const fullCode = codeLines.join("\n");

const tokenPattern =
  /("(?:[^"\\]|\\.)*"|\b(?:const|true|false)\b|\b(?:name|role|stack|learning|available)\b)/g;

function highlightLine(line: string): ReactNode[] {
  return line.split(tokenPattern).map((part, index) => {
    if (part.startsWith('"')) {
      return (
        <span key={index} className="text-emerald-300/90">
          {part}
        </span>
      );
    }

    if (/^(const|true|false)$/.test(part)) {
      return (
        <span key={index} className="text-accent">
          {part}
        </span>
      );
    }

    if (/^(name|role|stack|learning|available)$/.test(part)) {
      return (
        <span key={index} className="text-white/85">
          {part}
        </span>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

function TypingCode() {
  const reduceMotion = useReducedMotion();
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setTyped(fullCode);
      setDone(true);
      return;
    }

    let index = 0;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const type = () => {
      if (cancelled) return;

      index += 1;
      setTyped(fullCode.slice(0, index));

      if (index < fullCode.length) {
        timer = setTimeout(type, 16 + Math.random() * 26);
        return;
      }

      setDone(true);
      timer = setTimeout(() => {
        if (cancelled) return;
        index = 0;
        setTyped("");
        setDone(false);
        timer = setTimeout(type, 700);
      }, 4200);
    };

    timer = setTimeout(type, 900);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [reduceMotion]);

  const visibleLines = typed.split("\n");
  const currentLine = Math.max(visibleLines.length - 1, 0);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/90">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 size-52 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative flex items-center justify-between gap-3 border-b border-neutral-800 bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-white/15" />
          <span className="size-2 rounded-full bg-accent/70" />
        </div>
        <span className="font-mono text-[11px] tracking-wide text-neutral-500">
          developer.ts
        </span>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
          <span className="size-1.5 animate-pulse rounded-full bg-accent" />
          live
        </span>
      </div>

      <div className="relative min-h-[18.5rem] px-4 py-5 font-mono text-[12px] leading-6 sm:text-xs sm:leading-7">
        <p className="sr-only">
          A short code sample describing Kamrul as a full-stack developer using
          React, Next.js, Node.js, MongoDB, and authentication.
        </p>
        <div aria-hidden="true">
          {codeLines.map((_, index) => {
            const line = visibleLines[index] ?? "";
            const isCurrent = index === currentLine && !done;

            return (
              <div key={index} className="flex gap-4">
                <span className="w-4 shrink-0 select-none text-right text-[11px] text-neutral-700">
                  {index + 1}
                </span>
                <span className="whitespace-pre text-neutral-400">
                  {highlightLine(line)}
                  {isCurrent && (
                    <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-[caret-blink_1s_steps(1)_infinite] bg-accent align-middle" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-3 border-t border-neutral-800 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-600">
        <span>TypeScript · UTF-8</span>
        <span className={done ? "text-accent/80" : ""}>
          {done ? "Ready" : "Typing..."}
        </span>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl scroll-mt-24 py-16 md:w-[calc(100%-48px)] md:py-24"
    >
      <div className="mb-10 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <Reveal>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
            <span className="mr-3 text-accent">SKILLS</span> / My toolkit
          </p>
          <h2
            id="skills-heading"
            className="max-w-2xl text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.05em]"
          >
            The tools behind
            <br />
            <em className="font-medium not-italic text-accent">my craft.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:pt-2">
          <p className="max-w-md text-base leading-8 text-neutral-400">
            A hands-on stack for building polished interfaces, reliable APIs,
            and smooth digital experiences, chosen for clarity, speed, and room
            to grow.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
              20+ tools
            </span>
            <span className="rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Always learning
            </span>
          </div>
        </Reveal>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <div className="grid gap-4">
          {skillGroups.map(({ title, description, Icon, skills }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/35 hover:bg-neutral-900 hover:shadow-[0_28px_80px_-42px_rgba(255,0,85,0.7)] sm:p-6">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px scale-x-0 bg-linear-to-r from-transparent via-accent/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_10px_28px_-12px_#ff0055]">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                    <h3 className="text-xl font-bold tracking-tight">
                      {title}
                    </h3>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-3xl font-bold leading-none text-white/[0.055] transition-colors duration-300 group-hover:text-accent/20"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="relative mt-3 text-base leading-7 text-neutral-400">
                  {description}
                </p>

                <ul className="relative mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill.name}>
                      <span
                        className={`group/chip inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-[14px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent/[0.07] hover:text-white ${
                          skill.learning
                            ? "border-accent/20 bg-accent/[0.06] text-neutral-200"
                            : "border-white/10 bg-white/[0.025] text-neutral-300"
                        }`}
                      >
                        <skill.Icon
                          size={14}
                          aria-hidden="true"
                          className="shrink-0 text-neutral-500 transition-colors duration-300 group-hover/chip:text-accent"
                        />
                        {skill.name}
                        {skill.learning && (
                          <span
                            aria-hidden="true"
                            className="size-1 rounded-full bg-accent"
                          />
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-5 flex items-center gap-3 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-600">
                    {skills.length} skills
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-linear-to-r from-neutral-800 to-transparent transition-colors duration-300 group-hover:from-accent/30"
                  />
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-neutral-700 transition-colors duration-300 group-hover:bg-accent"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18} className="lg:sticky lg:top-24">
          <TypingCode />
          <div className="mt-3 flex items-start gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
            <Sparkles size={15} className="mt-0.5 shrink-0 text-accent" />
            <p className="text-sm leading-6 text-neutral-400">
              I learn by building, breaking things, and rebuilding them better.
            </p>
          </div>
          <div className="mt-3 rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Currently exploring
              </p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                03
              </span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {[
                "MongoDB data modelling",
                "Authentication flows",
                "Python fundamentals",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-neutral-400"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent/70"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
