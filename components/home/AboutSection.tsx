import { ArrowUpRight } from "lucide-react";
import Reveal from "../layout/Reveal";

const highlights = [
  { value: "01+", label: "Design contest win" },
  { value: "04+", label: "Personal projects" },
  { value: "∞", label: "Things left to learn" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto w-[calc(100%-36px)] max-w-5xl scroll-mt-24 border-t border-accent/60 py-16 sm:w-[calc(100%-48px)] sm:py-20 lg:py-24"
    >
      <div className="grid gap-8 sm:gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14 lg:gap-20">
        <Reveal>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
            <span className="mr-3 text-accent">01</span> / A little about me
          </p>
          <h2
            id="about-heading"
            className="max-w-lg text-[clamp(2.8rem,7vw,5rem)] font-bold leading-[0.98] tracking-[-0.055em]"
          >
            I like making
            <br />
            the web feel
            <br />
            <em className="font-medium text-accent">human.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.12} className="max-w-xl md:pt-1">
          <p className="text-base leading-8 text-neutral-100 sm:text-lg sm:leading-9">
            I&apos;m Kamrul, a curious developer who enjoys turning ideas into
            useful digital experiences, combining thoughtful design with
            practical engineering.
          </p>
          <p className="mt-4 text-base leading-8 text-neutral-400">
            My journey began with HTML, CSS, and JavaScript. As I learned how
            the web works, I moved into React and Next.js, TypeScript, and
            Tailwind CSS to build responsive interfaces and complete projects of
            my own. I enjoy making interfaces feel clear and intuitive, breaking
            a complicated feature into smaller pieces, and improving the details
            one step at a time.
          </p>
          <p className="mt-4 text-base leading-8 text-neutral-400">
            I&apos;m growing into full-stack development with Node.js, Express,
            MongoDB, APIs, and authentication. Projects like Bazar-Dor and
            DevCore help me turn what I learn into hands-on experience. Outside
            coding, I enjoy football and staying curious about how things work.
          </p>
          <a
            className="group mt-6 inline-flex items-center gap-2 border-b border-neutral-700 pb-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            href="/about"
          >
            A little more about me
            <ArrowUpRight
              size={15}
              className="text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>
      </div>

      <Reveal delay={0.16}>
        <div className="mt-14 grid grid-cols-2 gap-y-7 border-t border-neutral-800 pt-6 sm:mt-16 sm:pt-7 md:grid-cols-4 md:gap-5">
          {highlights.map((highlight) => (
            <div key={highlight.label}>
              <p className="text-3xl font-medium tracking-tight sm:text-4xl">
                {highlight.value.endsWith("+") ? (
                  <>
                    {highlight.value.slice(0, -1)}
                    <span className="text-accent">+</span>
                  </>
                ) : (
                  highlight.value
                )}
              </p>
              <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.17em] text-neutral-500 sm:text-[12px]">
                {highlight.label}
              </p>
            </div>
          ))}
          <p className="max-w-40 self-end text-[11px] uppercase leading-5 tracking-[0.15em] text-neutral-500 sm:text-[12px]">
            Good work is a practice,
            <br />
            not a finish line.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
