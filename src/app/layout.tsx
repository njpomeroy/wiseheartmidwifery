import type { Metadata } from "next";
import "./globals.css";
import "@/components/sites/wiseheartmidwifery/site.css";
import { asset } from "@/components/sites/wiseheartmidwifery/asset";
import { Footer } from "@/components/sites/wiseheartmidwifery/footer";
import { Header } from "@/components/sites/wiseheartmidwifery/header";
import { SITE_DESCRIPTION, StructuredData } from "@/components/sites/wiseheartmidwifery/structured-data";

export const metadata: Metadata = {
  title: {
    default: "Wise Heart Midwifery | Empower Your Birth Journey—Schedule Now",
    template: "%s — Wise Heart Midwifery",
  },
  description: SITE_DESCRIPTION,
  icons: { icon: asset("/favicon.webp") },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <head>
        <StructuredData />
      </head>
      <body className="wh-body">
        <Header />
        <main id="page">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
