import { ExternalLink } from "lucide-react";
import { PROJECTS_DATA, PORTFOLIO_PROJECT } from "@/data/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";

interface ProjectsProps {
  headingLevel?: "h1" | "h2";
}

export function Projects({ headingLevel = "h2" }: ProjectsProps) {
  const Heading = headingLevel;

  return (
    <section
      id="projetos"
      aria-labelledby="projects-section-heading"
      className="py-16 sm:py-24 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-3.5">
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.2em] uppercase text-[#38BDF8]">
            <span className="w-5 h-px bg-[#38BDF8]" aria-hidden="true" />
            <span>PROJETOS EM DESTAQUE</span>
          </div>
          <Heading
            id="projects-section-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F5F7FA] leading-[1.1]"
          >
            Projetos que construí e coloquei no ar.
          </Heading>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Cada projeto abaixo mostra o problema, o que foi implementado na
            prática, a stack utilizada e o estado atual sem exageros.
          </p>
        </div>

        {/* 01 Floyd Barbershop e 02 Jarvis */}
        <div className="space-y-8">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* 03 Portfólio pessoal — breve e direto */}
        <div className="hud-divider" />
        <article
          aria-labelledby="portfolio-project-heading"
          className="jarvis-glass rounded-2xl p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] tracking-[0.16em]">
                <span className="w-5 h-px bg-[#38BDF8]" aria-hidden="true" />
                <span className="text-[#38BDF8]">
                  PROJETO {PORTFOLIO_PROJECT.code}
                </span>
                <span className="text-white/20" aria-hidden="true">·</span>
                <span className="text-[#9CA3AF]">
                  {PORTFOLIO_PROJECT.category}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <h3
                  id="portfolio-project-heading"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F7FA]"
                >
                  {PORTFOLIO_PROJECT.title}
                </h3>
                <span className="font-mono px-2.5 py-1 rounded-full text-[10px] tracking-wider border bg-[#38BDF8]/10 border-[#38BDF8]/35 text-[#7DD3FC]">
                  {PORTFOLIO_PROJECT.statusLabel}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#C7D0DD] leading-relaxed">
                {PORTFOLIO_PROJECT.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PORTFOLIO_PROJECT.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs px-4 py-2.5 rounded-lg bg-[#0D1117]/80 border border-white/15 text-[#F5F7FA] hover:border-[#00F0FF]/60 hover:text-[#00F0FF] transition-colors inline-flex items-center gap-2"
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

              <a
                href={PORTFOLIO_PROJECT.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-semibold px-4 py-2.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 text-[#7DD3FC] hover:bg-[#38BDF8] hover:text-[#050811] transition-colors inline-flex items-center gap-2"
              >
                <span>SITE NA VERCEL</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl bg-[#050811]/70 border border-white/10 p-4 space-y-1">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
                Problema que resolve
              </h4>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                {PORTFOLIO_PROJECT.problem}
              </p>
            </div>
            <div className="rounded-xl bg-[#050811]/70 border border-white/10 p-4 space-y-1">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#10B981]">
                O que eu construí
              </h4>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                {PORTFOLIO_PROJECT.whatIBuilt}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF] mr-1">
              Stack:
            </span>
            {PORTFOLIO_PROJECT.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-[#0D1117]/80 border border-white/10 text-[#F5F7FA]/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </article>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="hud-divider" />
      </div>
    </section>
  );
}
