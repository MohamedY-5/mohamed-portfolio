
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohamed Y. Bangura | Software Engineer",
  description:
    "Personal portfolio of Mohamed Y. Bangura, showcasing software engineering, product design and technology projects.",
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
