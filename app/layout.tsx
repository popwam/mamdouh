import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Mamdouh Kemisha for Software Design", template: "%s | Mamdouh Kemisha" },
  description: "Registered Egyptian software design business building web platforms, mobile products and applied AI solutions.",
  keywords: ["software design", "web development", "mobile applications", "Egypt", "Mamdouh Kemisha", "POPWAM"],
  robots: { index: true, follow: true },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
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
