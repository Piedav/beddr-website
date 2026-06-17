import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beddr | Make Focus Social",
  description:
    "Beddr helps students and creators reduce screen addiction through competitive focus sessions and community motivation.",
  openGraph: {
    title: "Beddr | Make Focus Social",
    description:
      "A social focus app for students and creators who want their time back.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}