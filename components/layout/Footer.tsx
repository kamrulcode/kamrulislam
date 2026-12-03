import { Github, Instagram, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";

const socialLinks = [
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
  { label: "Twitter", Icon: Twitter },
  { label: "GitHub", Icon: Github },
];

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#portfolio" },
  { label: "Resume", href: "/#resume" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 py-14">
      <div className="mx-auto grid w-[calc(100%-34px)] max-w-5xl gap-9 border-b border-neutral-800 pb-11 md:w-[calc(100%-48px)] md:grid-cols-[2fr_1fr_1.2fr] md:gap-[70px]">
        <div className="md:col-span-1">
          <a
            className="inline-flex items-center gap-2.5 text-[27px] font-extrabold tracking-tight"
            href="/#home"
          >
            <span className="inline-block leading-[0.7]">
              <Image
                src="/logo.png"
                alt="Kamrul Islam logo"
                width={46}
                height={46}
              />
            </span>
            <span className="text-accent">Kamrul</span>
          </a>
          <h3 className="my-4 text-2xl font-semibold leading-none">
            Get Ready To Create
            <br />
            Great
          </h3>
          <p className="max-w-60 text-sm leading-7 text-neutral-500">
            Creating thoughtful digital experiences with purpose and
            personality.
          </p>
        </div>
        <div>
          <h4 className="mb-5 font-semibold">Quick Links</h4>
          {quickLinks.map((item) => (
            <a
              className="my-3 block text-sm text-neutral-400 hover:text-accent"
              key={item.label}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div>
          <h4 className="mb-5 font-semibold">Contact</h4>
          <a
            className="my-3 block text-sm text-neutral-400 hover:text-accent"
            href="mailto:kamrulislam.code@gmail.com"
          >
            kamrulislam.code@gmail.com
          </a>
          <a
            className="my-3 block text-sm text-neutral-400 hover:text-accent"
            href="https://maps.google.com/?q=Dhaka,Bangladesh"
            target="_blank"
            rel="noopener noreferrer"
          >
            Dhaka, Bangladesh
          </a>
          <a
            className="my-3 block text-sm text-neutral-400 hover:text-accent"
            href="/#contact"
          >
            Available for the right opportunity
          </a>
          <div className="mt-5 flex gap-2">
            {socialLinks.map(({ label, Icon }) => (
              <a
                className="grid size-9 place-items-center rounded-full bg-neutral-800 transition-colors hover:bg-accent"
                key={label}
                href="/#contact"
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-[calc(100%-34px)] max-w-5xl justify-between gap-3 pt-5 text-xs text-neutral-500 max-sm:flex-col md:w-[calc(100%-48px)]">
        <span>© 2026 Kamrul. All rights reserved.</span>
        <span>Designed with intention. Built with creativity.</span>
      </div>
    </footer>
  );
}
