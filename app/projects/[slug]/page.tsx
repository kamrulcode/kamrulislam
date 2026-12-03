import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Github,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";
import { getProject, projects } from "@/lib/projects";
import Reveal from "@/components/layout/Reveal";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project not found | Kamrul Islam" };
  }

  return {
    metadataBase: new URL(siteUrl),
    title: `${project.title} — Project Case Study | Kamrul Islam`,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} — Project Case Study`,
      description: project.subtitle,
      images: [
        {
          url: project.image,
          width: 1440,
          height: 900,
          alt: project.title,
        },
      ],
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const {
    title,
    subtitle,
    category,
    year,
    role,
    status,
    image,
    gallery,
    description,
    overview,
    features,
    stack,
    highlights,
    liveUrl,
    repositories,
    isPlaceholder,
  } = project;

  const info = [
    { label: "Year", value: year },
    { label: "Role", value: role },
    { label: "Category", value: category },
    { label: "Status", value: status },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex h-[70px] w-[calc(100%-34px)] max-w-5xl items-center justify-between gap-4 md:w-[calc(100%-48px)]">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight"
            aria-label="Kamrul Islam home"
          >
            <Image
              src="/logo.png"
              alt="Kamrul Islam"
              width={40}
              height={40}
              priority
            />
            <span className="text-accent">Kamrul</span>
          </Link>
          <Link
            href="/#portfolio"
            aria-label="Back to projects"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-3 py-2 text-xs font-semibold text-neutral-300 transition-colors hover:border-accent/50 hover:text-accent sm:px-4"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Back to projects</span>
          </Link>
        </div>
      </header>

      <section className="mx-auto w-[calc(100%-34px)] max-w-5xl pt-12 md:w-[calc(100%-48px)] md:pt-16">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              PROJECT CASE STUDY
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                isPlaceholder
                  ? "border-neutral-700 bg-white/[0.03] text-neutral-400"
                  : "border-accent/30 bg-accent/10 text-accent"
              }`}
            >
              {status}
            </span>
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-neutral-400 md:text-lg">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {liveUrl ? (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
              >
                View live demo <ArrowUpRight size={15} />
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 px-5 py-3 text-sm font-semibold text-neutral-600">
                <Globe size={15} /> Live demo coming soon
              </span>
            )}

            {repositories.length > 0 ? (
              repositories.map((repository) => (
                <a
                  key={repository.url}
                  href={repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Github size={15} /> {repository.label}
                </a>
              ))
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 px-5 py-3 text-sm font-semibold text-neutral-600 max-sm:hidden">
                <Github size={15} /> Repository coming soon
              </span>
            )}
          </div>
        </Reveal>

        {isPlaceholder && (
          <Reveal
            delay={0.08}
            className="mt-6 rounded-xl border border-accent/20 bg-accent/[0.045] p-4 text-sm leading-6 text-neutral-400"
          >
            <strong className="text-neutral-200">Placeholder case study.</strong>{" "}
            This project is intentionally marked as coming soon. Real
            screenshots, stack details, and links will be added when the work is
            ready.
          </Reveal>
        )}

        <Reveal
          delay={0.12}
          className="relative mt-8 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 p-2 md:mt-10"
        >
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
            <Image
              src={image}
              alt={`${title} project cover`}
              fill
              priority
              sizes="(max-width: 768px) 92vw, 1000px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto mt-10 w-[calc(100%-34px)] max-w-5xl md:w-[calc(100%-48px)]">
        <dl className="grid grid-cols-2 gap-y-6 border-y border-neutral-800 py-6 sm:grid-cols-4 md:gap-8">
          {info.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                {item.label}
              </dt>
              <dd className="mt-1.5 break-words text-sm font-medium text-neutral-200">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto w-[calc(100%-34px)] max-w-5xl py-14 md:w-[calc(100%-48px)] md:py-20">
        <div className="grid gap-7 md:grid-cols-[0.78fr_1.22fr] md:gap-16">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              OVERVIEW
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              The story behind {title}
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs text-neutral-400">
                {category}
              </span>
              <span className="rounded-full border border-neutral-800 bg-neutral-900 px-3 py-1 text-xs text-neutral-400">
                {year}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-5">
            <p className="text-base font-medium leading-8 text-neutral-300 md:text-lg md:leading-9">
              {description}
            </p>
            {overview.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-7 text-neutral-500 md:text-base md:leading-8"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="border-y border-neutral-800 bg-neutral-950/60">
        <div className="mx-auto w-[calc(100%-34px)] max-w-5xl py-14 md:w-[calc(100%-48px)] md:py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                WHAT IT DOES
              </span>
              <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
                Key features
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-neutral-500">
              The details that make {title} feel complete, useful, and easy to
              come back to.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.05}>
                <article className="group h-full rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-accent/30 hover:bg-neutral-900">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent group-hover:text-white">
                      <Check size={17} strokeWidth={2.2} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-3xl font-bold leading-none text-white/[0.055] transition-colors duration-300 group-hover:text-accent/20"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-400">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-34px)] max-w-5xl py-14 md:w-[calc(100%-48px)] md:py-20">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              GALLERY
            </span>
            <h2 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
              Inside the build
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-neutral-500">
            {isPlaceholder
              ? "Placeholder visuals reserve the gallery space until real project screenshots are available."
              : "A selection of screens from the live product, showing the experience end to end."}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {gallery.map((shot, index) => {
            const isWide =
              index === 0 ||
              (index === gallery.length - 1 && (gallery.length - 1) % 2 === 1);

            return (
              <Reveal
                key={shot.src}
                delay={index * 0.06}
                className={isWide ? "md:col-span-2" : ""}
              >
                <figure className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">
                  <div
                    className={`relative overflow-hidden ${
                      isWide ? "aspect-[16/9]" : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes={
                        isWide
                          ? "(max-width: 768px) 92vw, 1000px"
                          : "(max-width: 768px) 92vw, 490px"
                      }
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                  </div>
                  <figcaption className="sr-only">{shot.alt}</figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t border-neutral-800">
        <div className="mx-auto grid w-[calc(100%-34px)] max-w-5xl gap-4 py-14 md:w-[calc(100%-48px)] md:grid-cols-2 md:py-20">
          <Reveal className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 md:p-8">
            <div className="flex items-center gap-3">
              <Layers size={18} className="text-accent" />
              <h2 className="text-2xl font-bold">Project information</h2>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-5">
              {info.map((item) => (
                <div key={item.label} className="min-w-0">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 break-words text-sm font-medium text-neutral-200">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 border-t border-neutral-800 pt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                Repositories
              </h3>
              {repositories.length > 0 ? (
                <div className="mt-3 flex flex-col gap-2">
                  {repositories.map((repository) => (
                    <a
                      key={repository.url}
                      href={repository.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-accent"
                    >
                      <Github size={14} /> {repository.label}
                      <ArrowUpRight size={13} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-neutral-500">
                  Repository links are not available yet.
                </p>
              )}
            </div>
          </Reveal>

          <Reveal
            delay={0.08}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 md:p-8"
          >
            <div className="flex items-center gap-3">
              <Sparkles size={18} className="text-accent" />
              <h2 className="text-2xl font-bold">Highlights</h2>
            </div>

            <ul className="mt-6 space-y-5">
              {highlights.map((highlight) => (
                <li key={highlight.label} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                      {highlight.label}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-neutral-300">
                      {highlight.value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto w-[calc(100%-34px)] max-w-5xl pb-14 md:w-[calc(100%-48px)] md:pb-20">
        <Reveal className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900 px-6 py-10 text-center md:px-12 md:py-14">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
          />
          <div className="relative">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              NEXT STEP
            </span>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">
              {isPlaceholder
                ? "This case study is on its way"
                : `Explore ${title} live`}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-neutral-400">
              {isPlaceholder
                ? "The full build, screenshots, and source links will be published here when the project is ready. In the meantime, the rest of the portfolio is ready to explore."
                : "Open the live product, browse the source code, or head back to the portfolio to see the rest of the work."}
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
                >
                  Open live demo <ArrowUpRight size={15} />
                </a>
              )}
              {repositories[0] && (
                <a
                  href={repositories[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-950 px-5 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <Github size={15} /> View on GitHub
                </a>
              )}
              <Link
                href="/#portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-950 px-5 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent/50 hover:text-accent"
              >
                <ArrowLeft size={15} /> All projects
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-neutral-800">
        <div className="mx-auto flex w-[calc(100%-34px)] max-w-5xl flex-col gap-3 py-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between md:w-[calc(100%-48px)]">
          <span>© 2026 Kamrul. All rights reserved.</span>
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <ArrowLeft size={12} /> Back to projects
          </Link>
        </div>
      </footer>
    </main>
  );
}
