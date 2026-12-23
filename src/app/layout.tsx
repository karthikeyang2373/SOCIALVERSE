import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOCIALVERSE — Your world, together",
  description: "A fresh space to connect, share and discover.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
