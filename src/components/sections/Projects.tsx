import { PROJECTS_DATA } from "@/data/projects";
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
            Projetos que construí e estudei na prática.
          </Heading>
          <p className="text-sm sm:text-base text-[#9CA3AF] leading-relaxed">
            Cada projeto abaixo mostra o problema, o que foi implementado na
            prática, a stack utilizada e o estado atual sem exageros.
          </p>
        </div>

        {/* 01 Floyd Barbershop, 02 Jarvis e 03 PixForge */}
        <div className="space-y-8">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectShowcase key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="hud-divider" />
      </div>
    </section>
  );
}
