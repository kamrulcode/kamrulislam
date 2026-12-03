import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { projects } from "@/lib/projects";
import ButtonLink from "../layout/ButtonLink";
import Reveal from "../layout/Reveal";

export default function ProjectsSection() {
  return (
    <section
      id="portfolio"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl scroll-mt-24 pb-20 md:w-[calc(100%-48px)]"
    >
      <div className="mb-7 flex items-end justify-between gap-6 max-sm:block">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            SELECTED WORKS
          </span>
          <h2 className="mt-2 text-4xl font-bold leading-tight">My Projects</h2>
        </div>
        <p className="mt-3 max-w-sm text-base leading-7 text-neutral-400">
          A closer look at the products I&apos;m building, from pizza ordering
          and movie discovery to community volunteering and electric
          carpooling, with a focus on clean interfaces and reliable
          functionality.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => {
          const repository = project.repositories[0];

          return (
            <Reveal
              key={project.slug}
              delay={index * 0.07}
              className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 p-2"
            >
              <article>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group relative block h-[250px] overflow-hidden rounded-md"
                  aria-label={`View ${project.title} case study`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 700px) 90vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 grid size-9 translate-y-2 place-items-center rounded-full bg-accent opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight />
                  </span>
                </Link>

                <div className="flex items-start justify-between gap-3 px-1 pt-4">
                  <div>
                    <h3 className="text-xl font-semibold">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <small className="text-sm text-neutral-500">
                      {project.type}
                    </small>
                  </div>
                  <span className="shrink-0 rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400">
                    {project.tag}
                  </span>
                </div>

                <p className="mt-2 px-1 text-base leading-7 text-neutral-500">
                  {project.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 pb-2 pt-3 text-xs font-medium">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-accent"
                    >
                      <Globe size={12} /> Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-neutral-600">
                      <Globe size={12} /> Demo soon
                    </span>
                  )}

                  {repository ? (
                    <a
                      href={repository.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-400 transition-colors hover:text-accent"
                    >
                      <Github size={12} /> GitHub
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-neutral-600">
                      <Github size={12} /> Repo soon
                    </span>
                  )}

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 text-accent transition-colors hover:text-white"
                  >
                    Case study <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <div className="mt-7 text-center">
        <ButtonLink href="#contact">
          Start a project <ArrowUpRight size={13} />
        </ButtonLink>
      </div>
    </section>
  );
}
