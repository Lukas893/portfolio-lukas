import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projetos",
};

export default function ProjetosPage() {
  return (
    <div className="pt-16">
      <Projects />
    </div>
  );
}