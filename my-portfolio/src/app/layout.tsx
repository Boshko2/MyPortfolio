import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boshko Tarchugovski | Portfolio",
  description: "Boshko Tarchugovski — engineering student, curious builder, and lifelong learner.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
