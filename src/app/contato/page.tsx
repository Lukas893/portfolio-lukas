import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contato",
};

export default function ContatoPage() {
  return (
    <div className="pt-16">
      <Contact />
    </div>
  );
}
