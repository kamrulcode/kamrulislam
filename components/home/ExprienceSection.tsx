import { ArrowUpRight } from "lucide-react";
import Reveal from "../layout/Reveal";

export default function ExprienceSection() {
  return (
    <section className="mx-auto grid w-[calc(100%-34px)] max-w-5xl justify-items-center gap-8 py-8 pb-20 md:w-[calc(100%-48px)] md:grid-cols-[0.8fr_1.2fr] md:gap-20">
      <Reveal className="relative flex size-[190px] flex-col items-center justify-center overflow-hidden rounded-xl border border-neutral-800 bg-gradient-to-br from-neutral-900 to-neutral-950 before:absolute before:-bottom-20 before:-left-10 before:h-32 before:w-60 before:rounded-[50%] before:bg-gradient-to-r before:from-accent before:to-rose-950 before:blur-2xl md:size-[230px]">
        <div className="z-10 text-6xl font-extrabold">
          10<span className="text-accent">+</span>
        </div>
        <strong className="z-10 text-center text-xl leading-tight">
          Years Of
          <br />
          Experience
        </strong>
        <div className="absolute bottom-5 left-8 text-2xl text-accent">✳</div>
        <small className="z-10 mt-5 text-neutral-400">UI / UX Design</small>
      </Reveal>
      <Reveal delay={0.12} className="w-full">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          ABOUT ME
        </span>
        <h2 className="my-3 text-3xl font-bold leading-tight">
          Boost Business Strategic
          <br />
          Solutions with Us
        </h2>
        <p className="max-w-xl leading-7 text-neutral-400">
          I combine strategy, design, and a little bit of curiosity to turn
          complex ideas into clear, memorable digital experiences.
        </p>
        <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {[
            ["Design Thinking", "Ideas built around people."],
            ["Creative Vision", "Purposeful details that matter."],
          ].map(([title, detail]) => (
            <div
              className="rounded-lg border border-neutral-800 bg-neutral-900 p-4"
              key={title}
            >
              <span className="mb-2 block text-lg text-accent">✦</span>
              <b className="block text-lg">{title}</b>
              <small className="mt-1 block text-neutral-500">{detail}</small>
            </div>
          ))}
        </div>
        <a
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
          href="#contact"
        >
          Let&apos;s talk <ArrowUpRight size={13} />
        </a>
      </Reveal>
    </section>
  );
}
