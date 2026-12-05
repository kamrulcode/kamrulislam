import type { Metadata } from "next";
import "./globals.css";
import { Rajdhani } from "next/font/google";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CustomCursor from "@/components/layout/CustomCursor";

export const metadata: Metadata = {
  title: "Kamrul Islam | Full Stack Developer | Next.js & React",
  description:
    "Explore my developer portfolio showcasing modern web applications, creative projects, and professional skills in Next.js, React, TypeScript, and full-stack development",
};
const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={rajdhani.className}>
      <body>
        <CustomCursor />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
