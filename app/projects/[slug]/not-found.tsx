import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Project not found | Kamrul Islam",
  description: "This project case study could not be found.",
};

export default function ProjectNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-black px-5 text-white">
      <div className="w-full max-w-lg text-center">
        <Link
          href="/"
          aria-label="Kamrul Islam home"
          className="mb-9 inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight"
        >
          <Image
            src="/logo.png"
            alt="Kamrul Islam"
            width={42}
            height={42}
            priority
          />
          <span className="text-accent">Kamrul</span>
        </Link>
        <span className="block text-xs font-bold uppercase tracking-[0.2em] text-accent">
          PROJECT NOT FOUND
        </span>
        <h1 className="mt-3 text-5xl font-bold leading-none md:text-7xl">
          Lost in the <span className="text-accent">build.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-neutral-400">
          This case study doesn&apos;t exist yet. It may have moved, or the link
          might be wrong. Head back to the portfolio to explore the projects
          that are ready.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft size={14} /> Back to projects
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900 px-5 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent/50 hover:text-accent"
          >
            Go home <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </main>
  );
}
