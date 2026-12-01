import type { ReactNode } from "react";

export default function SectionTitle({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto mb-9 max-w-xl text-center">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff0055]">
        {eyebrow}
      </span>
      <h2 className="my-2 text-3xl font-bold leading-tight md:text-4xl">
        {children}
      </h2>
      <p className="mx-auto max-w-lg text-sm leading-7 text-neutral-500">
        Thoughtful ideas, meaningful experiences, and creative work made to
        leave a lasting impression.
      </p>
    </div>
  );
}
