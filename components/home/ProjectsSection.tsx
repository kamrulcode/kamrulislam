import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { photo, projects } from "./content";
import Reveal from "../layout/Reveal";

export default function ProjectsSection() {
  return (
    <section
      id="portfolio"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl pb-20 md:w-[calc(100%-48px)]"
    >
      <div className="mb-7 flex items-end justify-between gap-6 max-sm:block">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            SELECTED WORKS
          </span>
          <h2 className="mt-2 text-4xl font-bold leading-tight">
            Transforming Ideas
            <br />
            into Exceptional
          </h2>
        </div>
        <p className="mt-3 max-w-xs text-sm leading-6 text-neutral-400">
          Every project starts with a question and ends with an experience worth
          remembering.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal
            key={project.title}
            delay={index * 0.07}
            className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 p-2"
          >
            <a href="#contact" aria-label={`Discuss ${project.title}`}>
              <div className="group relative h-[250px] overflow-hidden rounded-md">
                <Image
                  src={photo(project.image)}
                  alt={project.title}
                  fill
                  sizes="(max-width: 700px) 90vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 grid size-9 translate-y-2 place-items-center rounded-full bg-accent opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight />
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-1 py-4">
                <div>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <small className="text-neutral-500">{project.type}</small>
                </div>
                <span className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400">
                  {project.tag}
                </span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <div className="mt-7 text-center">
        <a
          className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
          href="#contact"
        >
          View all works <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}
