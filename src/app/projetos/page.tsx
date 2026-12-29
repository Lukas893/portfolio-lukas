import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Projetos desenvolvidos por Lukas Macedo: Floyd Barbershop (Node.js, Express, MongoDB, WhatsApp API), Jarvis (assistente pessoal com agentes de IA) e este portfólio.",
};

export default function ProjetosPage() {
  return (
    <div className="pt-16">
      <Projects headingLevel="h1" />
    </div>
  );
}
