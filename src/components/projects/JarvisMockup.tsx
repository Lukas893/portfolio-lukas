"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Cpu, Database, Network, ShieldCheck } from "lucide-react";

type ScenarioId = "interface" | "llm" | "memory" | "approval";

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
    id: "interface",
    label: "FLUXO LOCAL",
    badge: "WEBSOCKETS",
    statusColor: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
    headline: "Entrada de comandos e resposta em tempo real",
    subtitle: "Interface local conectada ao núcleo em Node.js e Python.",
    steps: [
      {
        time: "ETAPA 01",
        event: "Pedido enviado pela interface local",
        status: "WS",
        tone: "cyan",
      },
      {
        time: "ETAPA 02",
        event: "Contexto relevante carregado",
        status: "PRONTO",
        tone: "emerald",
      },
      {
        time: "ETAPA 03",
        event: "Agente auxiliar selecionado por tarefa",
        status: "ROTEADO",
        tone: "emerald",
      },
    ],
    footerTag: "NODE.JS · PYTHON · WEBSOCKETS",
  },
  {
    id: "llm",
    label: "APIS DE LLM",
    badge: "MODELOS",
    statusColor: "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10",
    headline: "Integração com modelos de linguagem",
    subtitle: "Chamadas estruturadas a APIs de LLM com fallback simples.",
    steps: [
      {
        time: "PROMPT",
        event: "Montagem do contexto e instruções",
        status: "ENVIO",
        tone: "cyan",
      },
      {
        time: "API",
        event: "Consulta ao provedor configurado",
        status: "ATIVO",
        tone: "emerald",
      },
      {
        time: "FALLBACK",
        event: "Troca de modelo em caso de erro",
        status: "RESERVA",
        tone: "orange",
      },
    ],
    footerTag: "APIS DE LLM · AGENTES DE IA",
  },
  {
    id: "memory",
    label: "MEMÓRIA SQLITE",
    badge: "LOCAL",
    statusColor: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
    headline: "Contexto e histórico salvos em SQLite",
    subtitle: "Persistência leve no próprio computador para consulta rápida.",
    steps: [
      {
        time: "BUSCA",
        event: "Consulta de notas e contexto anterior",
        status: "SQLITE",
        tone: "cyan",
      },
      {
        time: "ESTADO",
        event: "Preferências e tarefas registradas",
        status: "SALVO",
        tone: "emerald",
      },
      {
        time: "HISTÓRICO",
        event: "Resumo da sessão armazenado",
        status: "LOCAL",
        tone: "emerald",
      },
    ],
    footerTag: "SQLITE · PERSISTÊNCIA LOCAL",
  },
  {
    id: "approval",
    label: "APROVAÇÃO HUMANA",
    badge: "CONTROLE",
    statusColor: "text-[#FF4D00] border-[#FF4D00]/35 bg-[#FF4D00]/10",
    headline: "Revisão antes de executar ações locais",
    subtitle: "Nenhuma automação sensível roda sem confirmação manual.",
    steps: [
      {
        time: "PROPOSTA",
        event: "Assistente sugere ação de automação",
        status: "REVISAR",
        tone: "orange",
      },
      {
        time: "DECISÃO",
        event: "Usuário aprova ou recusa a execução",
        status: "MANUAL",
        tone: "cyan",
      },
      {
        time: "REGISTRO",
        event: "Evento gravado no histórico local",
        status: "LOG",
        tone: "emerald",
      },
    ],
    footerTag: "SUPERVISÃO HUMANA · AMBIENTE LOCAL",
  },
];

const TONE_CLASSES = {
  cyan: "text-[#00F0FF] border-[#00F0FF]/30 bg-[#00F0FF]/10",
  emerald: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
  orange: "text-[#FF4D00] border-[#FF4D00]/30 bg-[#FF4D00]/10",
};

const ICON_MAP: Record<ScenarioId, typeof Cpu> = {
  interface: Cpu,
  llm: Network,
  memory: Database,
  approval: ShieldCheck,
};

const AUTO_CYCLE_MS = 3800;

export function JarvisMockup() {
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
      aria-label="Fluxo ilustrativo da arquitetura do projeto pessoal Jarvis"
    >
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#00F0FF]">
          <span className="h-2 w-2 rounded-full bg-[#FF4D00]" aria-hidden="true" />
          <span>FLUXO DE MÓDULOS · JARVIS</span>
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
            <span className="text-[#FF4D00] shrink-0">PROJETO PESSOAL</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
