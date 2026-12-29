"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Terminal,
  FolderGit2,
  ShieldCheck,
  ArrowUpRight,
  Server,
  Database,
  Clock,
  Bot,
} from "lucide-react";

const FOCUS_STEPS = [
  {
    num: "01",
    shortLabel: "APIs REST",
    label: "APIS REST · NODE.JS & EXPRESS",
    icon: Server,
    accentHex: "#00F0FF",
    activeTabClass:
      "bg-[#00F0FF]/12 border-[#00F0FF]/50 text-[#F5F7FA]",
    numClass: "text-[#00F0FF]",
    barColor: "bg-[#00F0FF]",
  },
  {
    num: "02",
    shortLabel: "Dados",
    label: "DADOS · SQL, MONGODB & SQLITE",
    icon: Database,
    accentHex: "#10B981",
    activeTabClass:
      "bg-[#10B981]/12 border-[#10B981]/50 text-[#F5F7FA]",
    numClass: "text-[#10B981]",
    barColor: "bg-[#10B981]",
  },
  {
    num: "03",
    shortLabel: "Automações",
    label: "AUTOMAÇÕES · CRON & WHATSAPP",
    icon: Clock,
    accentHex: "#38BDF8",
    activeTabClass:
      "bg-[#38BDF8]/12 border-[#38BDF8]/50 text-[#F5F7FA]",
    numClass: "text-[#38BDF8]",
    barColor: "bg-[#38BDF8]",
  },
  {
    num: "04",
    shortLabel: "Agentes de IA",
    label: "AGENTES DE IA · PYTHON & WEB",
    icon: Bot,
    accentHex: "#FF4D00",
    activeTabClass:
      "bg-[#FF4D00]/12 border-[#FF4D00]/50 text-[#F5F7FA]",
    numClass: "text-[#FF4D00]",
    barColor: "bg-[#FF4D00]",
  },
] as const;

const PROJECT_STATES = [
  {
    name: "Floyd Barbershop",
    detail: "Node.js · Express · MongoDB",
    status: "PUBLICADO",
    badgeClass: "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10",
  },
  {
    name: "Jarvis",
    detail: "Agentes de IA · Uso local",
    status: "PESSOAL",
    badgeClass: "text-[#FF4D00] border-[#FF4D00]/35 bg-[#FF4D00]/10",
  },
  {
    name: "PixForge",
    detail: "Simulação Pix · Webhooks",
    status: "ESTUDO",
    badgeClass: "text-[#38BDF8] border-[#38BDF8]/35 bg-[#38BDF8]/10",
  },
];

const AUTO_CYCLE_MS = 3800;

export function HeroMockup() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [cycleTick, setCycleTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % FOCUS_STEPS.length);
    }, AUTO_CYCLE_MS);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion, isPaused, activeIndex, cycleTick]);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    setCycleTick((prev) => prev + 1);
  };

  const current = FOCUS_STEPS[activeIndex];
  const ActiveIcon = current.icon;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.24, ease: "easeOut" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full"
    >
      {/* Cabeçalho do painel */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#9CA3AF]">
          — PAINEL TÉCNICO · STACK & PROJETOS
        </span>
        <span className="font-mono text-[10px] tracking-[0.16em] uppercase px-2.5 py-1 rounded-full bg-[#38BDF8]/10 text-[#7DD3FC] border border-[#38BDF8]/30">
          VISÃO GERAL · EM EVOLUÇÃO
        </span>
      </div>

      {/* Composição de 3 painéis com perspectiva 3D no desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch [perspective:1400px]">
        {/* Painel Esquerdo: Base Back-end & Dados */}
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          className="lg:col-span-3 jarvis-glass rounded-2xl p-5 flex flex-col justify-between gap-4 lg:[transform:rotateY(9deg)] transition-transform duration-500 hover:lg:[transform:rotateY(1deg)]"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#00F0FF]">
              BACK-END // BASE
            </span>
            <Terminal className="w-3.5 h-3.5 text-[#00F0FF]" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-[#050811]/80 border border-white/5">
              <p className="font-mono text-[10px] text-[#9CA3AF]">SERVIDOR</p>
              <p className="text-xs font-semibold text-[#F5F7FA] mt-0.5">
                Node.js, Express & APIs REST
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#050811]/80 border border-white/5">
              <p className="font-mono text-[10px] text-[#9CA3AF]">LINGUAGENS</p>
              <p className="text-xs font-semibold text-[#F5F7FA] mt-0.5">
                TypeScript, JavaScript & Python
              </p>
            </div>
            <div className="p-3 rounded-xl bg-[#050811]/80 border border-white/5">
              <p className="font-mono text-[10px] text-[#9CA3AF]">DADOS</p>
              <p className="text-xs font-semibold text-[#10B981] mt-0.5">
                SQL, MongoDB & SQLite
              </p>
            </div>
          </div>

          <span className="font-mono text-[10px] text-[#9CA3AF]">
            ● Código organizado · Git & Linux
          </span>
        </motion.div>

        {/* Painel Central Protagonista com Anel Orbital + 4 Abas Internas */}
        <div className="lg:col-span-6 jarvis-glass rounded-2xl p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between gap-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-[#00F0FF]/12 to-transparent animate-hud-scan"
          />

          <div className="relative flex items-center justify-between text-[10px] font-mono text-[#9CA3AF] pb-3 border-b border-white/10">
            <span className="text-[#F5F7FA] tracking-[0.16em]">
              LUKAS.DEV // FOCO PRÁTICO
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#10B981]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                aria-hidden="true"
              />
              {isPaused ? "PAUSADO" : "ATIVO"}
            </span>
          </div>

          {/* Anel Orbital Central + Item Ativo */}
          <div className="relative flex flex-col items-center justify-center gap-2 py-1">
            <svg
              viewBox="0 0 260 138"
              className="w-full max-w-[265px] h-auto"
              role="img"
              aria-label={`Diagrama animado da área ativa: ${current.label}`}
            >
              {/* Linhas laterais com fluxo */}
              <line
                x1="16"
                y1="69"
                x2="78"
                y2="69"
                stroke={current.accentHex}
                strokeOpacity="0.45"
                strokeWidth="1"
                className="animate-hud-flow transition-colors duration-300"
              />
              <line
                x1="182"
                y1="69"
                x2="244"
                y2="69"
                stroke={current.accentHex}
                strokeOpacity="0.45"
                strokeWidth="1"
                className="animate-hud-flow transition-colors duration-300"
              />
              <circle cx="16" cy="69" r="2.5" fill={current.accentHex} />
              <circle cx="244" cy="69" r="2.5" fill={current.accentHex} />

              {/* Anel externo */}
              <g
                className="animate-hud-spin"
                style={{ transformOrigin: "130px 69px" }}
              >
                <circle
                  cx="130"
                  cy="69"
                  r="50"
                  fill="none"
                  stroke={current.accentHex}
                  strokeOpacity="0.32"
                  strokeWidth="1.4"
                  strokeDasharray="18 8 4 8"
                />
              </g>

              {/* Anel intermediário */}
              <g
                className="animate-hud-spin-reverse"
                style={{ transformOrigin: "130px 69px" }}
              >
                <circle
                  cx="130"
                  cy="69"
                  r="38"
                  fill="none"
                  stroke={current.accentHex}
                  strokeOpacity="0.7"
                  strokeWidth="1.8"
                  strokeDasharray="28 14"
                />
              </g>

              {/* Núcleo pulsante suave */}
              <motion.circle
                cx="130"
                cy="69"
                r="24"
                fill={current.accentHex}
                fillOpacity="0.09"
                stroke={current.accentHex}
                strokeOpacity="0.55"
                strokeWidth="1.2"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { scale: [1, 1.07, 1], opacity: [0.75, 1, 0.75] }
                }
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "130px 69px" }}
              />
              <text
                x="130"
                y="67"
                textAnchor="middle"
                fill="#F5F7FA"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
                letterSpacing="1.4"
              >
                STACK
              </text>
              <text
                x="130"
                y="79"
                textAnchor="middle"
                fill={current.accentHex}
                fontSize="7"
                fontFamily="monospace"
              >
                {current.num} / 04
              </text>
            </svg>

            <div className="min-h-[24px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.num}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="inline-flex items-center gap-2 text-center"
                >
                  <ActiveIcon
                    className={`w-3.5 h-3.5 shrink-0 ${current.numClass}`}
                    aria-hidden="true"
                  />
                  <p
                    className={`font-mono text-[11px] tracking-wider ${current.numClass}`}
                  >
                    {current.label}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* 4 Abas Internas dentro do próprio card (grade 2x2 responsiva) */}
          <div
            role="tablist"
            aria-label="Áreas técnicas do painel"
            className="relative grid grid-cols-2 gap-2"
          >
            {FOCUS_STEPS.map((step, idx) => {
              const isActive = activeIndex === idx;
              const StepIcon = step.icon;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectStep(idx)}
                  className={`relative overflow-hidden text-left px-2.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                    isActive
                      ? step.activeTabClass
                      : "bg-[#050811]/75 border-white/10 text-[#9CA3AF] hover:border-white/25 hover:text-[#F5F7FA]"
                  }`}
                >
                  <div className="flex items-start gap-1.5 min-w-0">
                    <span
                      className={`font-mono text-[10px] font-semibold shrink-0 ${
                        isActive ? step.numClass : "text-white/35"
                      }`}
                    >
                      {step.num}
                    </span>
                    <StepIcon
                      className={`w-3 h-3 shrink-0 mt-0.5 hidden sm:block ${
                        isActive ? step.numClass : "text-[#9CA3AF]/70"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[10px] leading-snug tracking-wide min-w-0 break-words">
                      <span className="sm:hidden">{step.shortLabel}</span>
                      <span className="hidden sm:inline">{step.label}</span>
                    </span>
                  </div>

                  {/* Barra de progresso interna no item ativo */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10"
                    >
                      {!shouldReduceMotion && !isPaused ? (
                        <motion.span
                          key={`progress-${activeIndex}-${cycleTick}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: AUTO_CYCLE_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className={`block h-full w-full ${step.barColor}`}
                        />
                      ) : (
                        <span className={`block h-full w-full ${step.barColor}`} />
                      )}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative flex items-center justify-between gap-2 pt-3 border-t border-white/10 font-mono text-[10px] text-[#9CA3AF]">
            <span className="inline-flex items-center gap-1.5 truncate">
              <ShieldCheck
                className="w-3.5 h-3.5 text-[#10B981] shrink-0"
                aria-hidden="true"
              />
              Engenharia de Software · UniEVANGÉLICA
            </span>
            <span className="shrink-0">Anápolis-GO</span>
          </div>
        </div>

        {/* Painel Direito: Projetos e Estado Real */}
        <motion.div
          whileHover={shouldReduceMotion ? undefined : { y: -4 }}
          className="lg:col-span-3 jarvis-glass rounded-2xl p-5 flex flex-col justify-between gap-4 lg:[transform:rotateY(-9deg)] transition-transform duration-500 hover:lg:[transform:rotateY(-1deg)]"
        >
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="font-mono text-[10px] tracking-widest uppercase text-[#00F0FF]">
              PROJETOS // STATUS
            </span>
            <FolderGit2 className="w-3.5 h-3.5 text-[#00F0FF]" aria-hidden="true" />
          </div>

          <div className="space-y-2.5">
            {PROJECT_STATES.map((proj) => (
              <div
                key={proj.name}
                className="p-2.5 rounded-xl bg-[#050811]/80 border border-white/5 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F5F7FA] truncate">
                    {proj.name}
                  </p>
                  <p className="font-mono text-[10px] text-[#9CA3AF] truncate mt-0.5">
                    {proj.detail}
                  </p>
                </div>
                <span
                  className={`font-mono text-[9px] px-2 py-0.5 rounded border shrink-0 ${proj.badgeClass}`}
                >
                  {proj.status}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/projetos"
            className="font-mono text-[10px] text-[#38BDF8] hover:text-[#00F0FF] inline-flex items-center gap-1 transition-colors w-fit"
          >
            <span>Abrir página de projetos</span>
            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
