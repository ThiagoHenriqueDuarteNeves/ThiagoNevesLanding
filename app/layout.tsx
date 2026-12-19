import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Archivo } from "next/font/google";
import "./globals.css";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Thiago Neves | Qualidade de Software e Soluções em Inteligência Artificial",
  description:
    "QA Engineer / SDET — 5+ anos de experiência em qualidade de software, automação de testes, performance e IA aplicada à qualidade.",
};

export const viewport: Viewport = {
  themeColor: "#0B0B10",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${archivo.variable}`}>
      <body>
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="theme-color" content="#0B0B10" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  );
}
