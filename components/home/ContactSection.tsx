"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import ButtonLink, { buttonClasses } from "../layout/ButtonLink";
import Reveal from "../layout/Reveal";

const email = "kamrulislam.code@gmail.com";

const contactCards: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  note?: string;
}[] = [
  {
    icon: Mail,
    label: "Email",
    value: email,
    href: `mailto:${email}`,
    note: "Best way to reach me",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dhaka, Bangladesh",
    note: "Open to remote",
  },
  {
    icon: Clock3,
    label: "Response time",
    value: "Usually within 24 hours",
    note: "Mon – Sat",
  },
];

const fieldClasses =
  "h-12 w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 text-base text-white outline-none transition placeholder:text-neutral-600 focus:border-accent focus:ring-4 focus:ring-accent/10";

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  note,
}: (typeof contactCards)[number]) {
  const content = (
    <>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-accent transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent group-hover:text-white">
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
          {label}
        </p>
        <p className="mt-1 break-words text-base font-semibold leading-6 text-neutral-200">
          {value}
        </p>
      </div>
      {href ? (
        <ArrowUpRight
          size={17}
          className="shrink-0 text-neutral-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      ) : (
        <span className="hidden shrink-0 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-600 sm:block">
          {note}
        </span>
      )}
    </>
  );

  const className =
    "group flex items-center gap-4 rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:bg-neutral-900 sm:p-5";

  if (href) {
    return (
      <a className={className} href={href}>
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const senderName = String(data.get("name") ?? "").trim();
    const senderEmail = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const mailSubject = subject || `Portfolio enquiry from ${senderName}`;
    const mailBody = [
      `Name: ${senderName}`,
      `Email: ${senderEmail}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      mailSubject,
    )}&body=${encodeURIComponent(mailBody)}`;
    setSent(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl scroll-mt-24 border-t border-neutral-800 py-16 md:w-[calc(100%-48px)] md:py-24"
    >
      <div className="grid gap-7 md:grid-cols-[1.05fr_0.95fr] md:items-start">
        <Reveal>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
            <span className="mr-3 text-accent">04</span> / Let&apos;s connect
          </p>
          <h2
            id="contact-heading"
            className="max-w-2xl text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.05em]"
          >
            Ready to contribute.
            <br />
            <em className="font-medium not-italic text-accent">
              Let&apos;s build together.
            </em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="md:pt-2">
          <p className="max-w-xl text-base leading-8 text-neutral-400 sm:text-lg">
            I&apos;m open to junior developer roles, internships, freelance
            opportunities, and collaborations where I can create thoughtful
            digital experiences and keep growing as an engineer.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Available for the right opportunity
          </div>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1.02fr_0.98fr] lg:items-stretch">
        <div className="flex flex-col gap-3">
          {contactCards.map((card, index) => (
            <Reveal key={card.label} delay={index * 0.07}>
              <ContactCard {...card} />
            </Reveal>
          ))}

          <Reveal delay={0.2} className="mt-1 flex-1">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-accent/20 bg-neutral-900/70 p-5 sm:p-6">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-accent/15 blur-3xl"
              />
              <p className="relative text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                Start here
              </p>
              <h3 className="relative mt-2 text-2xl font-bold leading-tight">
                Have a project, role, or idea?
              </h3>
              <p className="relative mt-2 max-w-md text-base leading-7 text-neutral-400">
                Tell me what you&apos;re building and where you want to take it.
                I&apos;ll reply with a clear next step.
              </p>
              <div className="relative mt-5 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={`mailto:${email}`}
                  className="w-full sm:w-auto"
                >
                  Start a conversation <ArrowUpRight size={15} />
                </ButtonLink>
                <ButtonLink
                  href="/#portfolio"
                  variant="secondary"
                  className="w-full sm:w-auto"
                >
                  View my work
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <form
            className="flex h-full flex-col rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 sm:p-6"
            onSubmit={handleSubmit}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold">Send a message</h3>
                <p className="mt-1 text-base leading-6 text-neutral-500">
                  Share a few details and I&apos;ll get back to you.
                </p>
              </div>
              <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-400 sm:inline-flex">
                Open
              </span>
            </div>

            <div className="mt-5 grid flex-1 gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  Name
                </span>
                <input
                  required
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  className={fieldClasses}
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  Email
                </span>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  className={fieldClasses}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  Subject
                </span>
                <input
                  name="subject"
                  placeholder="What would you like to talk about?"
                  className={fieldClasses}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  Message
                </span>
                <textarea
                  required
                  name="message"
                  placeholder="Tell me about your project, role, or idea..."
                  className={`${fieldClasses} min-h-32 resize-y py-3`}
                />
              </label>
            </div>

            <button
              className={buttonClasses({
                variant: "primary",
                size: "md",
                className: "mt-4 w-full",
              })}
              type="submit"
            >
              {sent ? (
                <>
                  Open your email app <Check size={15} />
                </>
              ) : (
                <>
                  Send message <Send size={15} />
                </>
              )}
            </button>

            <p
              aria-live="polite"
              className="mt-3 text-center text-xs leading-5 text-neutral-500"
            >
              {sent ? (
                "Your email app should open with the message prefilled. If it doesn't, email me directly."
              ) : (
                <>
                  Opens your email app — or write to{" "}
                  <a
                    className="text-neutral-300 underline decoration-neutral-700 underline-offset-4 transition-colors hover:text-accent"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                </>
              )}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
