"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Calendar, Percent, MessageSquare, RotateCcw } from "lucide-react";

type ScenarioId = "slots" | "holiday" | "cancel" | "whatsapp";

interface Scenario {
  id: ScenarioId;
  label: string;
  badge: string;
  statusColor: string;
  headline: string;
  subtitle: string;
  steps: {
    time: string;
    event: string;
    status: string;
    tone: "cyan" | "emerald" | "orange";
  }[];
  footerTag: string;
}

const SCENARIOS: Scenario[] = [
  {
    id: "slots",
    label: "ALOCAÇÃO CONTÍGUA",
    badge: "30 MIN",
    statusColor: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
    headline: "Grade de horários em blocos de 30 min",
    subtitle: "Validação contígua no back-end sem sobreposição na agenda.",
    steps: [
      {
        time: "09:00",
        event: "Bloco Contíguo A",
        status: "OCUPADO",
        tone: "orange",
      },
      {
        time: "09:30",
        event: "Bloco Contíguo B",
        status: "LIVRE",
        tone: "emerald",
      },
      {
        time: "10:00",
        event: "Bloco Contíguo C",
        status: "OCUPADO",
        tone: "orange",
      },
    ],
    footerTag: "MONGODB ATLAS · ÍNDICE COMPOSTO",
  },
  {
    id: "holiday",
    label: "REGRA TARIFÁRIA",
    badge: "+20%",
    statusColor: "text-[#FF4D00] border-[#FF4D00]/35 bg-[#FF4D00]/10",
    headline: "Agendamento em domingo ou feriado",
    subtitle: "Acréscimo automático de 20% aplicado no servidor.",
    steps: [
      {
        time: "REGRA",
        event: "Domingos e Feriados",
        status: "ATIVO",
        tone: "emerald",
      },
      {
        time: "AJUSTE",
        event: "Taxa automática aplicada",
        status: "+20%",
        tone: "orange",
      },
      {
        time: "CAMADA",
        event: "Validação no Controller MVC",
        status: "SERVER",
        tone: "cyan",
      },
    ],
    footerTag: "NODE.JS · EXPRESS MVC",
  },
  {
    id: "cancel",
    label: "CANCELAMENTO 1-CLIQUE",
    badge: "IMEDIATO",
    statusColor: "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10",
    headline: "Cliente aciona link de cancelamento",
    subtitle: "Horário liberado imediatamente na grade.",
    steps: [
      {
        time: "10:30",
        event: "Status anterior na grade",
        status: "RESERVADO",
        tone: "orange",
      },
      {
        time: "AÇÃO",
        event: "Cancelamento em 1 clique",
        status: "OK",
        tone: "cyan",
      },
      {
        time: "10:30",
        event: "Disponibilidade atualizada",
        status: "LIBERADO",
        tone: "emerald",
      },
    ],
    footerTag: "PWA · SERVICE WORKERS",
  },
  {
    id: "whatsapp",
    label: "AUTOMAÇÃO WHATSAPP",
    badge: "BAILEYS",
    statusColor: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
    headline: "Rotina agendada via node-cron + Baileys",
    subtitle: "Lembrete preventivo e reativação de inativos (+25 dias).",
    steps: [
      {
        time: "JOB 01",
        event: "Lembrete preventivo automático",
        status: "ATIVO",
        tone: "emerald",
      },
      {
        time: "JOB 02",
        event: "Clientes inativos (+25 dias)",
        status: "REATIVAR",
        tone: "cyan",
      },
      {
        time: "CANAL",
        event: "WhatsApp Web API integrada",
        status: "CRON",
        tone: "emerald",
      },
    ],
    footerTag: "NODE-CRON · RENDER",
  },
];

const TONE_CLASSES = {
  cyan: "text-[#00F0FF] border-[#00F0FF]/30 bg-[#00F0FF]/10",
  emerald: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
  orange: "text-[#FF4D00] border-[#FF4D00]/30 bg-[#FF4D00]/10",
};

const ICON_MAP: Record<ScenarioId, typeof Calendar> = {
  slots: Calendar,
  holiday: Percent,
  cancel: RotateCcw,
  whatsapp: MessageSquare,
};

const AUTO_CYCLE_MS = 3800;

export function FloydMockup() {
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENARIOS.length);
    }, AUTO_CYCLE_MS);

    return () => clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  const current = SCENARIOS[activeIndex];
  const ActiveIcon = ICON_MAP[current.id];

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="rounded-2xl bg-[#0D1117]/80 border border-white/10 p-4 sm:p-5 backdrop-blur-md shadow-[0_20px_50px_rgba(0,0,0,0.45)] space-y-4"
      aria-label="Simulação interativa das regras do projeto Floyd Barbershop"
    >
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#00F0FF]">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
          <span>FLUXO DO SISTEMA · FLOYD</span>
        </div>
        <span
          className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full border transition-colors duration-300 ${current.statusColor}`}
        >
          {current.badge}
        </span>
      </div>

      {/* Seletores de Cenário */}
      <div className="grid grid-cols-2 gap-2">
        {SCENARIOS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-pressed={isSelected}
              className={`relative overflow-hidden font-mono text-[10px] tracking-[0.08em] px-2.5 sm:px-3 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#00F0FF]/12 border-[#00F0FF]/45 text-[#00F0FF]"
                  : "bg-[#060608]/70 border-white/10 text-[#9CA3AF] hover:border-white/25 hover:text-[#F5F7FA]"
              }`}
            >
              <span className="block truncate">{item.label}</span>
              {isSelected && !shouldReduceMotion && !isPaused && (
                <motion.span
                  key={`progress-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: AUTO_CYCLE_MS / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#00F0FF]/70"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Painel Dinâmico do Fluxo */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="rounded-xl bg-[#060608]/85 border border-white/10 p-4 space-y-3.5"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/25 text-[#00F0FF] shrink-0">
              <ActiveIcon className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-xs font-semibold text-[#F5F7FA]">
                {current.headline}
              </p>
              <p className="text-xs text-[#9CA3AF] mt-0.5 leading-relaxed">
                {current.subtitle}
              </p>
            </div>
          </div>

          {/* Timeline de Eventos */}
          <div className="space-y-2 pt-1">
            {current.steps.map((step, i) => (
              <motion.div
                key={`${current.id}-${step.event}`}
                initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.22, delay: i * 0.08 }}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#0D1117]/90 border border-white/5"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-[10px] text-[#00F0FF] shrink-0">
                    {step.time}
                  </span>
                  <span className="text-xs text-[#F5F7FA]/90 truncate">
                    {step.event}
                  </span>
                </div>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded border shrink-0 ${TONE_CLASSES[step.tone]}`}
                >
                  {step.status}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Rodapé Técnico */}
          <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2 font-mono text-[10px] text-[#9CA3AF]">
            <span className="truncate">{current.footerTag}</span>
            <span className="text-[#10B981] shrink-0">PUBLICADO · DEMO</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
