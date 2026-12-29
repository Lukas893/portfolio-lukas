"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Mail, Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ContactProps {
  headingLevel?: "h1" | "h2";
}

export function Contact({ headingLevel = "h2" }: ContactProps) {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const Heading = headingLevel;

  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    "Oportunidade Back-end / Full-Stack — Portfólio"
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <>
      <section
        id="contato"
        aria-labelledby="contact-heading"
        className="relative py-16 sm:py-24 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, y: 20, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="jarvis-glass rounded-3xl p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Chamada direta */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#38BDF8]">
                  <span className="w-5 h-px bg-[#38BDF8]" aria-hidden="true" />
                  <span>CONTATO</span>
                </div>

                <Heading
                  id="contact-heading"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA] leading-[1.1]"
                >
                  Vamos conversar?
                </Heading>

                <p className="text-base sm:text-lg text-[#C7D0DD] leading-relaxed max-w-2xl">
                  Buscando estágio ou vaga júnior back-end/full-stack, remoto ou
                  em Anápolis-GO. Se quiser falar sobre uma oportunidade ou
                  trocar uma ideia sobre meus projetos, é só chamar por um dos
                  canais diretos.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs font-bold tracking-wider px-5 py-3 rounded-lg bg-[#00F0FF] text-[#050811] hover:bg-[#38BDF8] jarvis-btn-hover inline-flex items-center gap-2 shadow-[0_0_24px_rgba(56,189,248,0.24)]"
                  >
                    <span>CONECTAR NO LINKEDIN</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>

                  <a
                    href={mailtoUrl}
                    className="font-mono text-xs font-semibold tracking-wider px-5 py-3 rounded-lg border border-[#38BDF8]/30 bg-[#0B1220]/80 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>ENVIAR E-MAIL</span>
                  </a>

                  <a
                    href={PROFILE.resumePath}
                    download="Curriculo_Lukas_Macedo.pdf"
                    className="font-mono text-xs font-semibold tracking-wider px-5 py-3 rounded-lg border border-white/15 bg-[#0B1220]/80 text-[#F5F7FA] hover:border-[#38BDF8]/65 hover:text-[#7DD3FC] jarvis-btn-hover inline-flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>BAIXAR CURRÍCULO</span>
                  </a>
                </div>
              </div>

              {/* Canais diretos */}
              <div className="lg:col-span-5 space-y-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9CA3AF] mb-2">
                  CANAIS DIRETOS
                </p>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jarvis-card-hover flex items-center justify-between gap-3 p-4 rounded-xl bg-[#050811]/80 border border-[#38BDF8]/15 group"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#38BDF8]">GITHUB</p>
                    <p className="text-sm font-medium text-[#F5F7FA] mt-0.5 truncate">
                      github.com/Lukas893
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#38BDF8] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jarvis-card-hover flex items-center justify-between gap-3 p-4 rounded-xl bg-[#050811]/80 border border-[#38BDF8]/15 group"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#10B981]">LINKEDIN</p>
                    <p className="text-sm font-medium text-[#F5F7FA] mt-0.5 truncate">
                      linkedin.com/in/lukasmacedo
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#10B981] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={`Copiar endereço de e-mail ${PROFILE.email}`}
                  className="jarvis-card-hover w-full text-left flex items-center justify-between gap-3 p-4 rounded-xl bg-[#050811]/80 border border-[#38BDF8]/15 group cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] text-[#38BDF8]">
                      {copied ? "E-MAIL COPIADO" : "E-MAIL (CLIQUE PARA COPIAR)"}
                    </p>
                    <p className="text-sm font-medium text-[#F5F7FA] mt-0.5 break-all">
                      {PROFILE.email}
                    </p>
                  </div>
                  {copied ? (
                    <Check
                      className="w-4 h-4 text-[#10B981] shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="w-4 h-4 text-[#9CA3AF] group-hover:text-[#38BDF8] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#050811]/70 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#9CA3AF]">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="text-[#38BDF8] font-bold">[LM]</span>
            <span>
              {PROFILE.shortName} · Engenharia de Software · {PROFILE.location}
            </span>
          </div>
          <Link
            href="/"
            className="hover:text-[#38BDF8] transition-colors"
          >
            VOLTAR AO INÍCIO ↑
          </Link>
        </div>
      </footer>
    </>
  );
}
