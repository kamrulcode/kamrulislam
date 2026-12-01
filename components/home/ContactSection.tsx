"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="contact"
      className="mx-auto mb-14 grid w-[calc(100%-34px)] max-w-5xl gap-7 rounded-xl border border-neutral-800 bg-neutral-900 p-5 md:mb-20 md:w-[calc(100%-48px)] md:grid-cols-[0.8fr_1.2fr] md:gap-11 md:p-11"
    >
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
          GET IN TOUCH
        </span>
        <h2 className="my-3 text-4xl font-bold leading-tight">
          Get Ready To
          <br />
          Create Great
        </h2>
        <p className="text-sm leading-6 text-neutral-400">
          Have a project in mind? Let&apos;s make something meaningful together.
        </p>
        <ul className="mt-5 space-y-4 text-sm text-neutral-300">
          <li className="flex items-center gap-3">
            <Mail size={14} className="text-accent" /> hello@reeni.design
          </li>
          <li className="flex items-center gap-3">
            <Phone size={14} className="text-accent" /> +1 234 567 890
          </li>
          <li className="flex items-center gap-3">
            <MapPin size={14} className="text-accent" /> New York, USA
          </li>
        </ul>
      </div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <div className="mb-5 text-center text-lg font-bold">GET IN TOUCH</div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            required
            placeholder="Your Name"
            aria-label="Your name"
            className="w-full rounded border border-neutral-700 bg-neutral-950 p-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <input
            required
            type="email"
            placeholder="Your Email"
            aria-label="Your email"
            className="w-full rounded border border-neutral-700 bg-neutral-950 p-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <input
            placeholder="Phone Number"
            aria-label="Phone number"
            className="w-full rounded border border-neutral-700 bg-neutral-950 p-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <input
            placeholder="Subject"
            aria-label="Subject"
            className="w-full rounded border border-neutral-700 bg-neutral-950 p-3 text-sm outline-none transition-colors focus:border-accent"
          />
          <textarea
            required
            placeholder="Tell me about your project..."
            aria-label="Message"
            className="col-span-full min-h-28 w-full resize-y rounded border border-neutral-700 bg-neutral-950 p-3 text-sm outline-none transition-colors focus:border-accent"
          />
        </div>
        <button
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-accent p-3 text-sm font-bold transition-transform hover:-translate-y-0.5"
          type="submit"
        >
          {sent ? "Message ready — thank you!" : "Send message"}{" "}
          <Send size={14} />
        </button>
      </form>
    </section>
  );
}
