import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Canais diretos para falar com Lukas Macedo sobre vagas de estágio ou desenvolvedor júnior back-end/full-stack.",
};

export default function ContatoPage() {
  return (
    <div className="pt-16">
      <Contact headingLevel="h1" />
    </div>
  );
}
