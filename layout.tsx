
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./global.css";

import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Ruang Nalar — Belajar Filsafat",
  description:
    "Belajar filsafat melalui persoalan kehidupan sehari-hari.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#f7f6f1] text-[#242720]">
        <SiteHeader />

        <main>{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}
