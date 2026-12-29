import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";

export const metadata: Metadata = {
  title: "Sobre e Habilidades",
  description:
    "Sobre Lukas Macedo — estudante de Engenharia de Software na UniEVANGÉLICA (Anápolis-GO), habilidades em Node.js, TypeScript, Python, SQL, MongoDB e Next.js.",
};

export default function SobrePage() {
  return (
    <div className="pt-16">
      <About headingLevel="h1" />
      <TechStack />
    </div>
  );
}
