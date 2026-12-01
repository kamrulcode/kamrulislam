import Image from "next/image";
import Reveal from "../layout/Reveal";
import SectionTitle from "../layout/SectionTitle";

const education = [
  {
    date: "2015 — 2017",
    title: "Master of Fine Arts",
    school: "University of Creative Arts",
    description:
      "A foundation in visual storytelling, design systems, and creative research.",
  },
  {
    date: "2011 — 2015",
    title: "Bachelor of Design",
    school: "School of Visual Communication",
    description:
      "Explored the intersection of art, technology, and human-centered design.",
  },
  {
    date: "2019 — 2020",
    title: "Advanced UI/UX",
    school: "Digital Design Institute",
    description:
      "Specialized in interaction design, prototyping, and product thinking.",
  },
  {
    date: "2021 — 2022",
    title: "Creative Leadership",
    school: "The Design Academy",
    description:
      "Developed collaborative workflows and a strategic approach to creative work.",
  },
];

const experience = [
  {
    role: "Senior Designer",
    time: "2022 — Present",
    company: "Studio North",
    description:
      "Leading digital experiences and creative direction for ambitious brands.",
  },
  {
    role: "Visual Designer",
    time: "2019 — 2022",
    company: "Pixel & Co.",
    description:
      "Crafted visual identities and product interfaces across multiple industries.",
  },
];

export default function ResumeSection() {
  return (
    <section
      id="resume"
      className="mx-auto w-[calc(100%-34px)] max-w-5xl py-3 pb-20 md:w-[calc(100%-48px)]"
    >
      <SectionTitle eyebrow="LEARNING & EXPERIENCE">
        Empowering Creativity
        <br />
        through
      </SectionTitle>
      <h3 className="my-7 flex items-center gap-3 text-xl font-semibold">
        Education <span className="h-px w-14 bg-neutral-700" />
      </h3>
      <div className="grid gap-3 md:grid-cols-2">
        {education.map((item) => (
          <Reveal
            key={item.title}
            className="rounded-lg border border-neutral-800 bg-neutral-900 p-5"
          >
            <small className="text-accent">{item.date}</small>
            <h4 className="my-2 text-xl font-semibold">{item.title}</h4>
            <b className="text-sm text-neutral-300">{item.school}</b>
            <p className="mt-2 text-sm leading-6 text-neutral-500">
              {item.description}
            </p>
          </Reveal>
        ))}
      </div>
      <div className="mt-7 grid items-center gap-5 md:grid-cols-2 md:gap-12">
        <div>
          <h3 className="my-7 flex items-center gap-3 text-xl font-semibold">
            Experiences <span className="h-px w-14 bg-neutral-700" />
          </h3>
          {experience.map((item) => (
            <div
              className="relative border-l border-neutral-700 pb-5 pl-5 before:absolute before:-left-1 before:top-1 before:size-2 before:rounded-full before:bg-accent"
              key={item.role}
            >
              <small className="text-accent">{item.time}</small>
              <h4 className="my-2 text-xl font-semibold">
                {item.role}{" "}
                <span className="font-normal text-neutral-500">
                  ({item.company})
                </span>
              </h4>
              <p className="text-sm leading-6 text-neutral-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
        <div className="relative h-80 overflow-hidden rounded-xl bg-neutral-900">
          <Image
            src="/exprience.png"
            alt="Designer portrait"
            fill
            sizes="(max-width: 700px) 90vw, 40vw"
            className="object-cover object-[center_30%] saturate-75"
          />
        </div>
      </div>
    </section>
  );
}
