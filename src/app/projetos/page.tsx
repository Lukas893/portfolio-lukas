import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Projetos de Lukas Macedo: Floyd Barbershop (sistema web publicado), Jarvis (assistente pessoal com agentes de IA) e PixForge (protótipo de estudo de cobranças Pix e webhooks).",
};

export default function ProjetosPage() {
  return (
    <div className="pt-16">
      <Projects headingLevel="h1" />
    </div>
  );
}
