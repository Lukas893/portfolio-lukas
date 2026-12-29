"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Server, Database, Globe, Terminal, Bot } from "lucide-react";
import { HoverGlowCard } from "@/components/ui/HoverGlowCard";

interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  icon: typeof Server;
  accent: string;
  items: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "backend",
    title: "Back-end",
    summary:
      "Construção de APIs, regras de negócio no servidor e scripts de automação.",
    icon: Server,
    accent: "text-[#00F0FF]",
    items: [
      "Node.js",
      "Express.js",
      "APIs REST",
      "TypeScript",
      "JavaScript",
      "Python",
    ],
  },
  {
    id: "data",
    title: "Dados",
    summary:
      "Modelagem, consultas estruturadas e persistência em projetos web e locais.",
    icon: Database,
    accent: "text-[#10B981]",
    items: ["SQL", "MongoDB", "SQLite"],
  },
  {
    id: "frontend",
    title: "Front-end / Web",
    summary:
      "Interfaces responsivas, comunicação em tempo real e apps instaláveis no navegador.",
    icon: Globe,
    accent: "text-[#38BDF8]",
    items: ["Next.js", "HTML5", "CSS3", "PWA", "WebSockets"],
  },
  {
    id: "tools",
    title: "Ferramentas e publicação",
    summary:
      "Versionamento de código, deploy em nuvem e base prática de sistemas e redes.",
    icon: Terminal,
    accent: "text-[#7DD3FC]",
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "Linux",
      "Redes TCP/IP e DNS",
    ],
  },
  {
    id: "automation-ai",
    title: "Automação e IA",
    summary:
      "Rotinas agendadas, mensageria e assistentes com modelos de linguagem usados nos projetos.",
    icon: Bot,
    accent: "text-[#FF4D00]",
    items: [
      "Automações",
      "Agentes de IA",
      "APIs de LLM",
      "WhatsApp API (Baileys)",
      "node-cron",
    ],
  },
];

export function TechStack() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="habilidades"
      aria-labelledby="stack-heading"
      className="relative py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3.5">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#38BDF8]">
            <span className="w-5 h-px bg-[#38BDF8]" aria-hidden="true" />
            <span>HABILIDADES</span>
          </div>
          <h2
            id="stack-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA] leading-[1.1]"
          >
            Tecnologias que uso e consigo explicar na prática.
          </h2>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Organizadas por área de uso nos meus projetos e estudos — sem barras
            de porcentagem nem tecnologias fora da minha rotina real.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.id}
                initial={
                  shouldReduceMotion
                    ? false
                    : { opacity: 0, y: 18, filter: "blur(4px)" }
                }
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <HoverGlowCard
                  subtle
                  className="rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-semibold text-[#F5F7FA]">
                        {group.title}
                      </h3>
                      <Icon
                        className={`w-4 h-4 shrink-0 ${group.accent}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                      {group.summary}
                    </p>
                  </div>

                  <ul
                    aria-label={`Tecnologias de ${group.title}`}
                    className="flex flex-wrap gap-2 pt-3 border-t border-white/10"
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#050811]/80 border border-[#38BDF8]/18 text-[#F5F7FA]/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </HoverGlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="hud-divider" />
      </div>
    </section>
  );
}
