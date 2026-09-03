import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Selim Abbes | Software Engineer",
  description:
    "Portfolio of Selim Abbes, Software Engineer and Full-Stack Developer.",
  keywords: [
    "Selim Abbes",
    "Software Engineer",
    "Full Stack Developer",
    "Angular",
    "React",
    "Spring Boot",
    "NestJS",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}