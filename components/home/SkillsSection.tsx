import SectionTitle from "../layout/SectionTitle";

const partners = [
  "◉ Linear",
  "◢ Framer",
  "▣ Notion",
  "✿ slack",
  "◉ Medium",
  "upwork",
  "amazon",
  "◉ asana",
];

export default function SkillsSection() {
  return (
    <section className="mx-auto w-[calc(100%-34px)] max-w-5xl py-9 md:w-[calc(100%-48px)] md:pb-24">
      <SectionTitle eyebrow="TRUSTED PARTNERS">You Can Find Me On</SectionTitle>
      <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-neutral-800 md:grid-cols-4">
        {partners.map((partner) => (
          <div
            className="border-b border-r border-neutral-800 px-2 py-5 text-center text-lg font-semibold text-neutral-400"
            key={partner}
          >
            {partner}
          </div>
        ))}
      </div>
    </section>
  );
}
