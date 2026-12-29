"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_LINKS = [
  { href: "/#inicio", matchPath: "/", label: "Início" },
  { href: "/#projetos", matchPath: "/projetos", label: "Projetos" },
  { href: "/#sobre", matchPath: "/sobre", label: "Sobre" },
  { href: "/#habilidades", matchPath: "/habilidades", label: "Habilidades" },
  { href: "/#contato", matchPath: "/contato", label: "Contato" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060608]/85 backdrop-blur-xl border-b border-white/10 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          : "bg-gradient-to-b from-[#060608]/90 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Identidade + Status */}
        <div className="flex items-center gap-4 min-w-0">
          <Link
            href="/"
            className="font-mono text-sm sm:text-base font-bold tracking-wider text-[#F5F7FA] flex items-center gap-2.5 group shrink-0"
            aria-label="Início — Lukas Macedo"
          >
            <span className="px-2 py-0.5 rounded bg-[#00F0FF]/10 border border-[#00F0FF]/35 text-[#00F0FF] transition-all duration-200 group-hover:bg-[#00F0FF]/20">
              [LM]
            </span>
            <span className="tracking-[0.14em]">{PROFILE.brandName}</span>
          </Link>

          <div
            className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1117]/90 border border-white/10"
            title={PROFILE.availability}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#9CA3AF] uppercase">
              {PROFILE.status}
            </span>
          </div>
        </div>

        {/* Navegação Desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#0D1117]/75 border border-white/10"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.matchPath === "/"
                ? pathname === "/"
                : pathname.startsWith(item.matchPath);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? "bg-[#00F0FF]/12 text-[#00F0FF] border border-[#00F0FF]/30"
                    : "text-[#9CA3AF] hover:text-[#F5F7FA] border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Ações */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href={PROFILE.resumePath}
            download="Curriculo_Lukas_Macedo.pdf"
            className="font-mono text-xs tracking-wider px-3.5 py-2 rounded-lg border border-white/15 bg-[#0D1117]/80 text-[#F5F7FA]/90 hover:border-[#00F0FF]/60 hover:text-[#00F0FF] transition-all inline-flex items-center gap-1.5"
            aria-label="Baixar currículo em PDF"
          >
            <span>CURRÍCULO</span>
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <Link
            href="/#contato"
            className="font-mono text-xs font-semibold tracking-wider px-4 py-2 rounded-lg bg-[#00F0FF] text-[#060608] hover:bg-[#38BDF8] transition-all inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(0,240,255,0.22)]"
          >
            <span>CONTATO</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Botão Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg border border-white/10 bg-[#0D1117] text-[#F5F7FA] hover:text-[#00F0FF] cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-[#060608]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-4 pb-6 space-y-4"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D1117] border border-white/10 w-fit">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
            <span className="font-mono text-[10px] tracking-wider text-[#9CA3AF]">
              {PROFILE.status}
            </span>
          </div>

          <nav className="flex flex-col space-y-1" aria-label="Navegação mobile">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.matchPath === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.matchPath);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2.5 px-2 text-sm border-b border-white/5 ${
                    isActive
                      ? "text-[#00F0FF] font-semibold"
                      : "text-[#F5F7FA]/90 hover:text-[#00F0FF]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={PROFILE.resumePath}
              download="Curriculo_Lukas_Macedo.pdf"
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs text-center py-2.5 px-4 rounded-lg border border-white/15 bg-[#0D1117] text-[#F5F7FA] inline-flex items-center justify-center gap-2"
            >
              <span>CURRÍCULO (PDF)</span>
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <Link
              href="/#contato"
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs font-semibold text-center py-2.5 px-4 rounded-lg bg-[#00F0FF] text-[#060608]"
            >
              IR PARA CONTATO
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
