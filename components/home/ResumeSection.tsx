import { ArrowUpRight, Download } from "lucide-react";
import ButtonLink from "../layout/ButtonLink";
import Reveal from "../layout/Reveal";

const journey = [
  {
    period: "Present",
    category: "Education",
    title: "BSc in Physics",
    organization: "Government Shaheed Suhrawardy College · University of Dhaka",
    description:
      "Studying physics while developing skills in software engineering, logical thinking, and problem solving.",
  },
  {
    period: "Ongoing",
    category: "Development",
    title: "Independent developer",
    organization: "Personal projects & continuous learning",
    description:
      "Building with React and Next.js, exploring backend development, and improving through real projects and hands-on practice.",
  },
  {
    period: "Milestone",
    category: "Design",
    title: "Freelancer.com design contest winner",
    organization: "Website design · Candle product brief",
    description:
      "Won a website design contest and delivered the handover — a valuable lesson in interpreting a brief and delivering work for a client.",
  },
];

export default function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl scroll-mt-24 border-t border-neutral-800 py-16 md:w-[calc(100%-48px)] md:py-24"
    >
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
        <span className="mr-3 text-accent">03</span> / The journey
      </p>

      <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <Reveal>
          <h2
            id="resume-heading"
            className="max-w-xl text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.05em]"
          >
            Learning by
            <br />
            <em className="font-medium not-italic text-accent">doing.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:pt-2">
          <p className="max-w-md text-base leading-8 text-neutral-400 sm:text-lg">
            Every project teaches me something new. Here&apos;s a snapshot of
            the path so far, the studies, the practice, and the milestones that
            keep me moving forward.
          </p>
          {/* <div className="mt-5 flex flex-wrap items-center gap-3">
            <ButtonLink
              href="/cv.pdf"
              download="Kamrul-Islam-CV.pdf"
              size="lg"
              ariaLabel="Download Kamrul Islam's CV as a PDF"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white/15">
                <Download size={15} strokeWidth={2.2} />
              </span>
              <span className="flex flex-col items-start leading-none">
                <span>Download CV</span>
                <span className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.26em] text-white/70">
                  PDF · Resume
                </span>
              </span>
            </ButtonLink>
            <ButtonLink href="/#portfolio" variant="secondary" size="lg">
              View projects <ArrowUpRight size={15} />
            </ButtonLink>
          </div> */}
        </Reveal>
      </div>

      <div className="relative mt-12">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[6px] top-2 w-px bg-linear-to-b from-accent/60 via-neutral-800 to-transparent md:left-[7px]"
        />

        <div className="space-y-4">
          {journey.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="group relative pl-8 md:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 size-3.5 rounded-full border-2 border-accent bg-black shadow-[0_0_18px_rgba(255,0,85,0.45)] transition-transform duration-300 group-hover:scale-110 md:size-4"
                />

                <div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-neutral-900 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                      {item.period}
                    </span>
                    {/* <span
                      aria-hidden="true"
                      className="h-px w-5 bg-neutral-700"
                    /> */}
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-base font-medium leading-7 text-neutral-300">
                    {item.organization}
                  </p>
                  <p className="mt-3 max-w-3xl text-base leading-8 text-neutral-400">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
