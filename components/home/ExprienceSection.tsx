import Reveal from "../layout/Reveal";

const steps = [
  {
    number: "01",
    title: "Build a strong foundation",
    description:
      "I started with the fundamentals of the web and grew into building polished, responsive interfaces with React and Next.js.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    number: "02",
    title: "Learn by making real projects",
    description:
      "Personal projects help me connect the pieces: thoughtful UX, reusable components, practical APIs, and reliable data.",
    skills: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "03",
    title: "Keep growing full-stack",
    description:
      "I'm developing my backend skills and learning to build complete applications that are accessible and maintainable.",
    skills: ["Node.js", "Express", "MongoDB"],
  },
];

export default function ExprienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl scroll-mt-24 border-t border-neutral-800 py-16 md:w-[calc(100%-48px)] md:py-24"
    >
      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-start">
        <Reveal>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
            <span className="mr-3 text-accent">02</span> / Experience
          </p>
          <h2
            id="experience-heading"
            className="max-w-2xl text-balance text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.05em]"
          >
            Learning by building, growing with{" "}
            <em className="font-medium not-italic text-accent">
              every project.
            </em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:pt-2">
          <p className="max-w-md text-base leading-8 text-neutral-400 sm:text-lg">
            A hands-on path from frontend fundamentals toward complete,
            user-focused applications — shaped by curiosity and a lot of
            practice.
          </p>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal key={step.number} delay={index * 0.08} className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-accent/35 hover:bg-neutral-900 hover:shadow-[0_28px_80px_-42px_rgba(255,0,85,0.7)] sm:p-6">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px scale-x-0 bg-linear-to-r from-transparent via-accent/60 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-accent/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-sm font-bold text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent group-hover:text-white group-hover:shadow-[0_10px_28px_-12px_#ff0055]">
                  {step.number}
                </span>
                <span
                  aria-hidden="true"
                  className="text-3xl font-bold leading-none text-white/[0.055] transition-colors duration-300 group-hover:text-accent/20"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="relative mt-5 text-xl font-bold leading-snug">
                {step.title}
              </h3>
              <p className="relative mt-3 flex-1 text-base leading-7 text-neutral-400">
                {step.description}
              </p>

              <ul className="relative mt-5 flex flex-wrap gap-2">
                {step.skills.map((skill) => (
                  <li
                    className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1.5 text-[12px] font-medium text-neutral-400 transition-colors duration-300 group-hover:border-accent/20 group-hover:text-neutral-300"
                    key={skill}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
