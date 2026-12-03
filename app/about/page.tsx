import type { Metadata } from "next";
import About from "@/components/pages/About";

export const metadata: Metadata = {
  title: "About | Kamrul Islam",
  description:
    "Get to know Kamrul Islam, a curious web developer building thoughtful digital experiences.",
};

export default function AboutPage() {
  return <About />;
}
