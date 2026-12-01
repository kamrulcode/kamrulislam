import type { Metadata } from "next";
import "./globals.css";
import { Rajdhani } from "next/font/google";

export const metadata: Metadata = {
  title: "Reeni — Julian Tobias | Creative Portfolio",
  description: "A bold, modern personal portfolio for a creative professional.",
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
      <body>{children}</body>
    </html>
  );
}
