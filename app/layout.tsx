import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranjeet Kumar | DevAgency — Web Development",
  description:
    "Ranjeet Kumar builds modern web applications, high-performance e-commerce experiences, and digital products for ambitious businesses.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Ranjeet Kumar | DevAgency",
    description: "Thoughtful design. Reliable development. Digital experiences that move business forward.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
