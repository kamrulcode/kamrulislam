# Reeni Creative Portfolio

Responsive dark portfolio inspired by the supplied reference screenshots. Built with Next.js App Router, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Customize
- Update the name, copy, social links, contact details, services, pricing, and project data in the components under `components/`.
- Replace the Unsplash image IDs in `photo()` calls with your own royalty-free images.
- Change the accent color by editing `--color-accent` in `app/globals.css`.

## Navbar behavior
The navbar slides into view after scrolling more than 110px, highlights the section in view, and collapses to a mobile menu on smaller screens.
