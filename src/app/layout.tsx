import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premium Portfolio | Full-Stack Developer",
  description: "A showcase of high-performance digital experiences and elegant designs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="antialiased scroll-smooth"
    >
      <body>{children}</body>
    </html>
  );
}
