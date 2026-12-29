"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  Wrench,
  Code2,
  MapPin,
  Languages,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { HoverGlowCard } from "@/components/ui/HoverGlowCard";

interface AboutProps {
  headingLevel?: "h1" | "h2";
}

const HIGHLIGHTS = [
  {
    icon: GraduationCap,
    tag: "FORMAÇÃO",
    title: "Engenharia de Software — UniEVANGÉLICA",
    period: "Iniciando o 4º período · Prev. 06/2029",
    detail:
      "Graduação em andamento com base em lógica, bancos de dados, arquitetura de software e desenvolvimento web.",
    accent: "text-[#38BDF8]",
  },
  {
    icon: Wrench,
    tag: "EXPERIÊNCIA PRÁTICA",
    title: "Suporte e Infraestrutura de TI (Autônomo)",
    period: "2024 – Atual",
    detail:
      "Atendimento prático com diagnóstico em Windows e Linux, hardware e configuração de redes locais (TCP/IP e DNS).",
    accent: "text-[#10B981]",
  },
  {
    icon: Code2,
    tag: "PROJETOS & EVOLUÇÃO",
    title: "Back-end, Automações e IA Aplicada",
    period: "Aprendizado contínuo",
    detail:
      "Construção de projetos pessoais publicados com Node.js, TypeScript, Python, SQL, MongoDB, APIs REST e agentes de IA para consolidar prática real de código.",
    accent: "text-[#00F0FF]",
  },
];

export function About({ headingLevel = "h2" }: AboutProps) {
  const shouldReduceMotion = useReducedMotion();
  const Heading = headingLevel;

  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="relative py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Coluna Esquerda: Texto humano e direto */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 20, filter: "blur(4px)" }
            }
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#38BDF8]">
              <span className="w-5 h-px bg-[#38BDF8]" aria-hidden="true" />
              <span>SOBRE MIM</span>
            </div>

            <Heading
              id="about-heading"
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F5F7FA] leading-[1.12]"
            >
              Estudante de Engenharia de Software com foco em back-end e prática real.
            </Heading>

            <div className="space-y-4 text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
              <p>
                Sou{" "}
                <strong className="text-[#F5F7FA] font-semibold">
                  {PROFILE.shortName}
                </strong>
                , moro em Anápolis-GO e estou começando o 4º período de
                Engenharia de Software na UniEVANGÉLICA (conclusão prevista em
                06/2029).
              </p>
              <p>
                Meu interesse principal está em back-end, APIs REST, automações e
                aplicações práticas com agentes de IA. Aprendo construindo
                projetos completos — da modelagem de dados à publicação na web.
              </p>
              <p>
                Desde 2024 também atuo de forma autônoma com suporte e
                infraestrutura de TI, o que me deu familiaridade real com Linux,
                redes locais e diagnóstico de problemas. Hoje busco minha
                primeira oportunidade como estagiário ou desenvolvedor júnior
                (remoto ou em Anápolis) para contribuir em equipe e continuar
                evoluindo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <HoverGlowCard subtle className="rounded-xl p-3.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#10B981] uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Localização</span>
                  </div>
                  <p className="text-xs text-[#F5F7FA]/90">
                    Anápolis-GO · Aberto a trabalho remoto
                  </p>
                </div>
              </HoverGlowCard>

              <HoverGlowCard subtle className="rounded-xl p-3.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#38BDF8] uppercase tracking-wider">
                    <Languages className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Idiomas</span>
                  </div>
                  <p className="text-xs text-[#F5F7FA]/90">
                    Português nativo · Inglês básico (leitura técnica)
                  </p>
                </div>
              </HoverGlowCard>
            </div>

            <p className="text-xs text-[#9CA3AF] leading-relaxed pt-3 border-t border-white/10">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] mr-2">
                Certificações:
              </span>
              Scrum Fundamentals Certified (SFC) — SCRUMstudy (2026) · Formação
              Node.js e Git/GitHub — Alura
            </p>
          </motion.div>

          {/* Coluna Direita: Trajetória resumida */}
          <div className="lg:col-span-7 space-y-4">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 18, filter: "blur(4px)" }
                  }
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: "easeOut",
                  }}
                >
                  <HoverGlowCard className="rounded-2xl p-5 sm:p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase">
                        <Icon
                          className={`w-4 h-4 ${item.accent}`}
                          aria-hidden="true"
                        />
                        <span className={item.accent}>{item.tag}</span>
                      </div>
                      <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#38BDF8]/8 border border-[#38BDF8]/20 text-[#9CA3AF] w-fit">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-[#F5F7FA]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed mt-1.5">
                      {item.detail}
                    </p>
                  </HoverGlowCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="hud-divider" />
      </div>
    </section>
  );
}
