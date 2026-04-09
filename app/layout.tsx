import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kashif Nadeem | Senior Full Stack Developer",
  description:
    "Immersive portfolio for Kashif Nadeem, a full stack developer focused on React Native, Next.js, Laravel, and scalable mobile-web architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
