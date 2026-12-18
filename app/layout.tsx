import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rachit Chaddha — Data Engineer",
  description:
    "Portfolio of Rachit Chaddha, a Data Engineer building reliable, scalable data pipelines and analytics platforms.",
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
