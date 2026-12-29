import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/layout/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://lukasmacedo.vercel.app";

export const viewport: Viewport = {
  themeColor: "#050811",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lukas Macedo | Desenvolvedor Back-end e Full-Stack",
    template: "%s | Lukas Macedo",
  },
  description:
    "Portfólio de Lukas Macedo — estudante de Engenharia de Software na UniEVANGÉLICA (Anápolis-GO). Construo APIs, automações e sistemas web com Node.js, TypeScript, Python e SQL. Buscando estágio ou vaga júnior.",
  keywords: [
    "Lukas Macedo",
    "Desenvolvedor Back-end",
    "Desenvolvedor Full-Stack",
    "Estágio Desenvolvimento",
    "Desenvolvedor Júnior",
    "Engenharia de Software",
    "Node.js",
    "TypeScript",
    "Python",
    "SQL",
    "Express.js",
    "MongoDB",
    "Next.js",
    "APIs REST",
    "Anápolis",
  ],
  authors: [{ name: "Lukas Fonseca Figueiredo Macedo" }],
  creator: "Lukas Fonseca Figueiredo Macedo",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Lukas Macedo — Portfólio",
    title: "Lukas Macedo | Desenvolvedor Back-end e Full-Stack",
    description:
      "APIs, automações e sistemas web com Node.js, TypeScript, Python e SQL. Estudante de Engenharia de Software (UniEVANGÉLICA · Anápolis-GO) buscando estágio ou vaga júnior.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lukas Macedo | Desenvolvedor Back-end e Full-Stack",
    description:
      "APIs, automações e sistemas web com Node.js, TypeScript, Python e SQL. Buscando estágio ou vaga júnior.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#050811] text-[#F5F7FA] selection:bg-[#38BDF8]/30 selection:text-[#F5F7FA]">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#00F0FF] focus:text-[#050811] focus:font-mono focus:text-xs focus:font-bold"
        >
          Pular para o conteúdo principal
        </a>
        <div className="min-h-screen flex flex-col bg-global-hud overflow-x-clip">
          <Header />
          <main id="conteudo-principal" className="flex-1">
            {children}
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
