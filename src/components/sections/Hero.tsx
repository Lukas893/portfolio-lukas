"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  Download,
  GraduationCap,
  MapPin,
  Mail,
  Briefcase,
  User,
  MessageSquare,
  Heart,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { HeroMockup } from "@/components/ui/HeroMockup";
import { HoverGlowCard } from "@/components/ui/HoverGlowCard";

const QUICK_PROJECTS = [
  {
    code: "01",
    title: "Floyd Barbershop",
    tag: "Publicado online",
    tagClass: "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/30",
    summary:
      "Sistema web de agendamento com Node.js, Express, MongoDB, PWA e rotinas via WhatsApp.",
  },
  {
    code: "02",
    title: "Jarvis",
    tag: "Projeto pessoal",
    tagClass: "text-[#FF4D00] bg-[#FF4D00]/10 border-[#FF4D00]/30",
    summary:
      "Assistente pessoal local com agentes de IA em Node.js, Python, SQLite e WebSockets.",
  },
  {
    code: "03",
    title: "PixForge",
    tag: "Protótipo · Estudo",
    tagClass: "text-[#38BDF8] bg-[#38BDF8]/10 border-[#38BDF8]/30",
    summary:
      "Protótipo de estudo para simular cobranças Pix, filas assíncronas e webhooks em tempo real.",
  },
];

const CORE_STACK = [
  "Node.js",
  "TypeScript",
  "JavaScript",
  "Python",
  "SQL",
  "Express.js",
  "MongoDB",
  "SQLite",
  "Next.js",
  "APIs REST",
  "Automações",
  "Agentes de IA",
];

const PAGE_SHORTCUTS = [
  {
    href: "/sobre",
    icon: User,
    accent: "text-[#38BDF8]",
    title: "Sobre & Habilidades",
    detail:
      "Formação na UniEVANGÉLICA, suporte/infra desde 2024, certificações e stack defensável.",
  },
  {
    href: "/contato",
    icon: MessageSquare,
    accent: "text-[#00F0FF]",
    title: "Contato",
    detail:
      "Canais diretos (LinkedIn, GitHub, e-mail e currículo) para estágio ou vaga júnior.",
  },
  {
    href: "/apoiar",
    icon: Heart,
    accent: "text-[#10B981]",
    title: "Apoiar via Pix",
    detail:
      "QR Code e chave Pix para apoiar o desenvolvimento de novos projetos e estudos.",
  },
];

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
      transition: { duration: 0.52, delay, ease: "easeOut" as const },
    }),
  };

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Brilho ambiente animado sutil no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 left-1/2 w-[620px] h-[300px] rounded-full bg-[#38BDF8]/12 blur-[120px] animate-hud-glow"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20 space-y-12 sm:space-y-14">
        {/* Bloco 1: Abertura + Posicionamento honesto */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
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

          <motion.div
            custom={0.07}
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

            <p className="text-base sm:text-lg text-[#C7D0DD] max-w-2xl mx-auto leading-relaxed pt-1">
              Construo APIs, automações e sistemas web com{" "}
              <span className="text-[#F5F7FA] font-medium">
                Node.js, TypeScript, Python e SQL
              </span>
              . Foco em código legível, back-end bem estruturado e projetos reais
              publicados.
            </p>
          </motion.div>

          {/* Cards de contexto (mesma animação dos cards de projetos, sem ser clicáveis) */}
          <motion.div
            custom={0.14}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left"
          >
            <HoverGlowCard subtle className="rounded-xl px-4 py-3.5 h-full">
              <div className="flex items-start gap-2.5">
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
            </HoverGlowCard>

            <HoverGlowCard subtle className="rounded-xl px-4 py-3.5 h-full">
              <div className="flex items-start gap-2.5">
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
            </HoverGlowCard>

            <HoverGlowCard subtle className="rounded-xl px-4 py-3.5 h-full">
              <div className="flex items-start gap-2.5">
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
            </HoverGlowCard>
          </motion.div>

          {/* Botões claros de ação e contato */}
          <motion.div
            custom={0.2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <Link
              href="/projetos"
              className="w-full sm:w-auto font-mono text-xs font-bold tracking-wider px-5 py-3 rounded-lg bg-[#00F0FF] text-[#050811] hover:bg-[#38BDF8] jarvis-btn-hover inline-flex items-center justify-center gap-2 shadow-[0_0_28px_rgba(56,189,248,0.28)]"
            >
              <span>VER PROJETOS</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-[#38BDF8]/25 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center justify-center gap-2"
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
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-[#38BDF8]/25 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center justify-center gap-2"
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
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>CURRÍCULO</span>
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex-1 sm:flex-initial font-mono text-xs font-semibold tracking-wider px-4 py-3 rounded-lg bg-[#0B1220]/80 border border-white/15 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center justify-center gap-2"
              aria-label={`Enviar e-mail para ${PROFILE.email}`}
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>E-MAIL</span>
            </a>
          </motion.div>
        </div>

        {/* Bloco 2: Painel visual 3D animado (honesto) */}
        <HeroMockup />

        <div className="hud-divider" />

        {/* Bloco 3: Prévia dos 3 projetos */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#38BDF8]">
              <span className="w-5 h-px bg-[#38BDF8]" aria-hidden="true" />
              <span>PROJETOS EM DESTAQUE</span>
            </div>
            <Link
              href="/projetos"
              className="font-mono text-xs text-[#38BDF8] hover:text-[#00F0FF] inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Ver detalhes completos</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {QUICK_PROJECTS.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 18, filter: "blur(4px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: "easeOut" }}
                className="h-full"
              >
                <Link href="/projetos" className="block h-full rounded-2xl">
                  <HoverGlowCard subtle className="rounded-2xl p-5 h-full flex flex-col justify-between gap-3">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="text-[#9CA3AF]">PROJETO {item.code}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full border ${item.tagClass}`}
                        >
                          {item.tag}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold text-[#F5F7FA] group-hover:text-[#BAE6FD] transition-colors">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                        {item.summary}
                      </p>
                    </div>

                    <span className="font-mono text-[11px] text-[#38BDF8] inline-flex items-center gap-1 pt-2 border-t border-white/10">
                      <span>Inspecionar projeto</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </HoverGlowCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bloco 4: Faixa de stack principal */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="jarvis-glass-subtle rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="shrink-0 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#38BDF8]">
              STACK PRINCIPAL
            </p>
            <p className="text-xs sm:text-sm text-[#9CA3AF]">
              Tecnologias que uso no dia a dia dos meus projetos
            </p>
          </div>

          <ul
            aria-label="Stack principal"
            className="flex flex-wrap gap-2"
          >
            {CORE_STACK.map((tech) => (
              <li
                key={tech}
                className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#050811]/85 border border-[#38BDF8]/20 text-[#F5F7FA]/90"
              >
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Bloco 5: Chamadas visuais para Sobre, Contato e Apoiar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PAGE_SHORTCUTS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.href}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: "easeOut" }}
                className="h-full"
              >
                <Link href={card.href} className="block h-full rounded-2xl">
                  <HoverGlowCard
                    subtle
                    className="rounded-2xl p-5 h-full flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <Icon
                          className={`w-4 h-4 ${card.accent}`}
                          aria-hidden="true"
                        />
                        <ArrowRight
                          className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#38BDF8] transition-all group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                      <h2 className="text-base font-semibold text-[#F5F7FA]">
                        {card.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                        {card.detail}
                      </p>
                    </div>
                  </HoverGlowCard>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
