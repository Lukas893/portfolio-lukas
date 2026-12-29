"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowDown,
  Download,
  GraduationCap,
  MapPin,
  Mail,
  Briefcase,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 18,
      filter: shouldReduceMotion ? "none" : "blur(4px)",
    },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.55, delay, ease: "easeOut" as const },
    }),
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden scroll-mt-20"
    >
      <div className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 px-4 sm:px-6 lg:px-8">
        {/* Brilho azul-claro sutil atrás do conteúdo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[280px] rounded-full bg-[#38BDF8]/10 blur-[110px]"
        />

        <div className="relative z-10 max-w-4xl mx-auto space-y-7">
          {/* Status objetivo */}
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0D1117]/90 border border-[#10B981]/30"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
            </span>
            <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#10B981]">
              Buscando estágio ou vaga júnior · Remoto ou Anápolis-GO
            </span>
          </motion.div>

          {/* Identidade + Posicionamento */}
          <motion.div
            custom={0.08}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="space-y-3"
          >
            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F5F7FA] leading-[1.08]"
            >
              {PROFILE.shortName}{" "}
              <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#00F0FF] to-[#7DD3FC]">
                Desenvolvedor back-end e full-stack em início de carreira
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#C7D0DD] max-w-2xl leading-relaxed pt-1">
              Construo APIs, automações e sistemas web com{" "}
              <span className="text-[#F5F7FA] font-medium">
                Node.js, TypeScript, Python e SQL
              </span>
              . Foco em código legível, back-end bem estruturado e projetos reais
              publicados.
            </p>
          </motion.div>

          {/* Contexto objetivo: formação, cidade e objetivo */}
          <motion.div
            custom={0.16}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <div className="jarvis-glass-subtle rounded-xl px-4 py-3 flex items-start gap-2.5">
              <GraduationCap
                className="w-4 h-4 text-[#38BDF8] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  Formação
                </p>
                <p className="text-xs sm:text-sm text-[#F5F7FA] leading-snug mt-0.5">
                  Engenharia de Software · UniEVANGÉLICA (4º período, prev. 06/2029)
                </p>
              </div>
            </div>

            <div className="jarvis-glass-subtle rounded-xl px-4 py-3 flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  Localização
                </p>
                <p className="text-xs sm:text-sm text-[#F5F7FA] leading-snug mt-0.5">
                  Anápolis-GO · Aberto a trabalho remoto ou presencial
                </p>
              </div>
            </div>

            <div className="jarvis-glass-subtle rounded-xl px-4 py-3 flex items-start gap-2.5">
              <Briefcase
                className="w-4 h-4 text-[#00F0FF] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                  Objetivo
                </p>
                <p className="text-xs sm:text-sm text-[#F5F7FA] leading-snug mt-0.5">
                  Estágio ou Desenvolvedor Júnior Back-end / Full-Stack
                </p>
              </div>
            </div>
          </motion.div>

          {/* Botões claros de ação e contato */}
          <motion.div
            custom={0.24}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projetos"
              className="w-full sm:w-auto font-mono text-xs font-bold tracking-wider px-5 py-3 rounded-lg bg-[#00F0FF] text-[#050811] hover:bg-[#38BDF8] transition-all inline-flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(56,189,248,0.28)]"
            >
              <span>VER PROJETOS</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-[#38BDF8]/25 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] transition-all inline-flex items-center justify-center gap-2"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
              <span>GITHUB</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-[#38BDF8]/25 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] transition-all inline-flex items-center justify-center gap-2"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span>LINKEDIN</span>
            </a>

            <a
              href={PROFILE.resumePath}
              download="Curriculo_Lukas_Macedo.pdf"
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] transition-all inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>CURRÍCULO</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] transition-all inline-flex items-center justify-center gap-2"
              aria-label={`Enviar e-mail para ${PROFILE.email}`}
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>E-MAIL</span>
            </a>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hud-divider" />
      </div>
    </section>
  );
}
