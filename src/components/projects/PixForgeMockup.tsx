"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ShieldCheck, Zap, RefreshCw, Radio } from "lucide-react";

type ScenarioId = "charge" | "outbox" | "retry" | "sse";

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
    id: "charge",
    label: "COBRANÇA PIX",
    badge: "IDEMPOTENTE",
    statusColor: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
    headline: "POST /v1/pix/charges · HTTP 201",
    subtitle: "Chave de idempotência validada e QR Code gerado sem duplicidade.",
    steps: [
      {
        time: "00:01",
        event: "API Key validada (SHA-256)",
        status: "AUTH OK",
        tone: "cyan",
      },
      {
        time: "00:04",
        event: "Cobrança R$ 149,90 gravada (Neon)",
        status: "CREATED",
        tone: "emerald",
      },
      {
        time: "00:06",
        event: "Evento pix.charge.paid enfileirado",
        status: "OUTBOX",
        tone: "cyan",
      },
    ],
    footerTag: "POSTGRESQL · DRIZZLE ORM",
  },
  {
    id: "outbox",
    label: "OUTBOX ACID",
    badge: "ZERO PERDA",
    statusColor: "text-[#10B981] border-[#10B981]/35 bg-[#10B981]/10",
    headline: "Transactional Outbox + Worker",
    subtitle: "Gravação do pagamento e do evento na mesma transação ACID.",
    steps: [
      {
        time: "00:02",
        event: "BEGIN TRANSACTION (charges + outbox)",
        status: "COMMIT",
        tone: "emerald",
      },
      {
        time: "00:05",
        event: "Worker consome outbox pendente",
        status: "BULLMQ",
        tone: "cyan",
      },
      {
        time: "00:08",
        event: "Payload assinado com HMAC-SHA256",
        status: "SIGNED",
        tone: "emerald",
      },
    ],
    footerTag: "AES-256-GCM · UPSTASH REDIS",
  },
  {
    id: "retry",
    label: "RETRY & FALHAS",
    badge: "BACKOFF",
    statusColor: "text-[#FF4D00] border-[#FF4D00]/35 bg-[#FF4D00]/10",
    headline: "Simulador de Falhas (HTTP 500 → 200)",
    subtitle: "Retentativa exponencial automática via BullMQ sem bloquear a API.",
    steps: [
      {
        time: "T+0s",
        event: "Tentativa #1 → Endpoint Flaky",
        status: "500 ERR",
        tone: "orange",
      },
      {
        time: "T+2s",
        event: "Tentativa #2 → Backoff Exponencial",
        status: "TIMEOUT",
        tone: "orange",
      },
      {
        time: "T+6s",
        event: "Tentativa #3 → Entrega confirmada",
        status: "200 OK",
        tone: "emerald",
      },
    ],
    footerTag: "BULLMQ WORKERS · RENDER",
  },
  {
    id: "sse",
    label: "STREAM SSE",
    badge: "AO VIVO",
    statusColor: "text-[#00F0FF] border-[#00F0FF]/35 bg-[#00F0FF]/10",
    headline: "Observabilidade via Server-Sent Events",
    subtitle: "Redis Pub/Sub transmite latência, status e cURL em tempo real.",
    steps: [
      {
        time: "LIVE",
        event: "Canal Redis Pub/Sub conectado",
        status: "STREAM",
        tone: "cyan",
      },
      {
        time: "38ms",
        event: "x-pixforge-signature verificada",
        status: "HMAC OK",
        tone: "emerald",
      },
      {
        time: "SYNC",
        event: "Replay cURL pronto no Inspector",
        status: "READY",
        tone: "cyan",
      },
    ],
    footerTag: "FASTIFY SSE · NEXT.JS VERCEL",
  },
];

const TONE_CLASSES = {
  cyan: "text-[#00F0FF] border-[#00F0FF]/30 bg-[#00F0FF]/10",
  emerald: "text-[#10B981] border-[#10B981]/30 bg-[#10B981]/10",
  orange: "text-[#FF4D00] border-[#FF4D00]/30 bg-[#FF4D00]/10",
};

const ICON_MAP: Record<ScenarioId, typeof Zap> = {
  charge: Zap,
  outbox: ShieldCheck,
  retry: RefreshCw,
  sse: Radio,
};

const AUTO_CYCLE_MS = 3800;

export function PixForgeMockup() {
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
    >
      {/* Cabeçalho HUD */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#00F0FF]">
          <span className="h-2 w-2 rounded-full bg-[#10B981] animate-pulse" />
          <span>MOTOR DE WEBHOOKS · PIXFORGE</span>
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
              className={`relative overflow-hidden font-mono text-[10px] tracking-[0.12em] px-3 py-2 rounded-lg border text-left transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#00F0FF]/12 border-[#00F0FF]/45 text-[#00F0FF]"
                  : "bg-[#060608]/70 border-white/10 text-[#9CA3AF] hover:border-white/25 hover:text-[#F5F7FA]"
              }`}
            >
              <span>{item.label}</span>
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
              <p className="font-mono text-xs font-semibold text-[#F5F7FA] truncate">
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
          <div className="pt-2 border-t border-white/5 flex items-center justify-between font-mono text-[10px] text-[#9CA3AF]">
            <span>{current.footerTag}</span>
            <span className="text-[#10B981]">ONLINE · SA-EAST-1</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}