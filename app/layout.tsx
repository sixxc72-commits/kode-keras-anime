import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kode Keras Aika — Visual Novel Romance",
  description:
    "Visual novel romance anime sekolah Jepang. Pecahkan kode keras tsundere Aika dan temukan ending sejatimu.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0a0612",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-dvh bg-nightBg text-pink-50">{children}</body>
    </html>
  );
}
