"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ExternalLink, ChevronDown, ChevronUp, Info } from "lucide-react";
import { ProjectData } from "@/data/projects";
import {
  ProjectSwitcher,
  ProjectViewMode,
} from "@/components/projects/ProjectSwitcher";
import { BusinessView } from "@/components/projects/BusinessView";
import { EngineeringView } from "@/components/projects/EngineeringView";
import { FloydMockup } from "@/components/projects/FloydMockup";
import { JarvisMockup } from "@/components/projects/JarvisMockup";
import { PixForgeMockup } from "@/components/projects/PixForgeMockup";

interface ProjectShowcaseProps {
  project: ProjectData;
  index: number;
}

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [mode, setMode] = useState<ProjectViewMode>("engineering");
  const [isExpanded, setIsExpanded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleOpenArchitecture = () => {
    setMode("engineering");
    setIsExpanded(true);
    setTimeout(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  return (
    <motion.article
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 20, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative py-6 sm:py-10"
    >
      {index > 0 && <div className="hud-divider mb-10 sm:mb-12" />}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Coluna de prova concreta do projeto */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.16em]">
            <span className="w-5 h-px bg-[#00F0FF]" aria-hidden="true" />
            <span className="text-[#00F0FF]">
              PROJETO {project.code}
            </span>
            <span className="text-white/20" aria-hidden="true">·</span>
            <span className="text-[#9CA3AF]">{project.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F5F7FA]">
              {project.title}
            </h2>
            <span
              className={`font-mono px-2.5 py-1 rounded-full text-[10px] tracking-wider border ${
                project.isPersonal
                  ? "bg-[#FF4D00]/10 border-[#FF4D00]/35 text-[#FF4D00]"
                  : "bg-[#10B981]/10 border-[#10B981]/35 text-[#10B981]"
              }`}
            >
              {project.statusLabel}
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#C7D0DD] leading-relaxed">
            {project.description}
          </p>

          {/* Problema e O que eu construí visíveis imediatamente */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-[#0B1220]/70 border border-white/10 p-4 space-y-1.5">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
                {project.id === "pixforge"
                  ? "Problema que quis estudar"
                  : "Problema que resolve"}
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="rounded-xl bg-[#0B1220]/70 border border-white/10 p-4 space-y-1.5">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#10B981]">
                {project.id === "pixforge"
                  ? "O que foi implementado no protótipo"
                  : "O que eu construí"}
              </h3>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                {project.whatIBuilt}
              </p>
            </div>
          </div>

          {/* Nota transparente sobre contexto */}
          <p className="flex items-start gap-2 text-xs text-[#9CA3AF] leading-relaxed">
            <Info
              className="w-3.5 h-3.5 text-[#38BDF8] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{project.honestNote}</span>
          </p>

          {/* Stack */}
          <div className="space-y-2 pt-1">
            {project.stackGroups.map((group) => (
              <div
                key={group.group}
                className="flex flex-wrap items-center gap-1.5"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF] mr-1">
                  {group.group}:
                </span>
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#0D1117]/80 border border-white/10 text-[#F5F7FA]/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </div>

          {/* Links funcionais */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-semibold px-4 sm:px-5 py-2.5 rounded-lg bg-[#00F0FF] text-[#060608] hover:bg-[#38BDF8] jarvis-btn-hover inline-flex items-center gap-2 shadow-[0_0_22px_rgba(0,240,255,0.2)]"
              >
                <span>{project.liveLabel ?? "VER DEMO ONLINE"}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs px-4 sm:px-5 py-2.5 rounded-lg bg-[#0D1117]/80 border border-white/15 text-[#F5F7FA] hover:border-[#00F0FF]/60 hover:text-[#00F0FF] jarvis-btn-hover inline-flex items-center gap-2"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span>VER NO GITHUB</span>
              </a>
            )}
            <button
              type="button"
              onClick={handleOpenArchitecture}
              className="font-mono text-xs px-4 py-2.5 rounded-lg bg-[#0D1117]/80 border border-[#38BDF8]/25 text-[#7DD3FC] hover:border-[#38BDF8]/65 hover:bg-[#38BDF8]/10 jarvis-btn-hover inline-flex items-center gap-2 cursor-pointer"
            >
              <span>ARQUITETURA E DADOS</span>
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visual interativo do projeto */}
        <div className="lg:col-span-5">
          {project.id === "floyd-barbershop" ? (
            <FloydMockup />
          ) : project.id === "jarvis-ai" ? (
            <JarvisMockup />
          ) : (
            <PixForgeMockup />
          )}
        </div>
      </div>

      {/* Painel técnico opcional (recolhido por padrão) */}
      <div
        ref={panelRef}
        className="mt-8 pt-5 border-t border-white/10 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="group flex items-center gap-2.5 font-mono text-xs text-[#9CA3AF] hover:text-[#F5F7FA] transition-colors cursor-pointer text-left"
          >
            <span className="text-[#00F0FF]" aria-hidden="true">—</span>
            <span className="uppercase tracking-[0.14em]">
              {isExpanded
                ? "Recolher arquitetura e detalhes técnicos"
                : "Ver arquitetura, fluxo de dados e decisões técnicas"}
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-[#00F0FF] shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown
                className="w-4 h-4 text-[#00F0FF] shrink-0 group-hover:translate-y-0.5 transition-transform"
                aria-hidden="true"
              />
            )}
          </button>

          {isExpanded && (
            <ProjectSwitcher
              projectId={project.id}
              projectTitle={project.title}
              mode={mode}
              onChange={setMode}
            />
          )}
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              key="panel-body"
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pt-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 10, filter: "blur(4px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: -10, filter: "blur(4px)" }
                    }
                    transition={{ duration: 0.22, ease: "easeOut" }}
                  >
                    {mode === "business" ? (
                      <BusinessView project={project} />
                    ) : (
                      <EngineeringView project={project} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
