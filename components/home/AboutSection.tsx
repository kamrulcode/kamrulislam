import Reveal from "../layout/Reveal";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl py-14 text-center md:w-[calc(100%-48px)] md:py-[70px]"
    >
      <Reveal>
        <p className="mx-auto max-w-3xl text-sm leading-8 text-neutral-400 md:text-lg">
          A personal <em className="not-italic text-accent">portfolio</em> is a
          collection of your work that is as unique as your achievements, and
          skills that highlight{" "}
          <em className="not-italic text-accent">web design</em> in your
          abilities and professional growth. It serves as a personal portfolio
          in <em className="not-italic text-accent">since 2009</em> a collection
          of your work.
        </p>
      </Reveal>
    </section>
  );
}
