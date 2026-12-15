import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { EngineeringPillars } from "@/components/sections/EngineeringPillars";
import { TechStack } from "@/components/sections/TechStack";

export const metadata: Metadata = {
  title: "Sobre & Stack",
};

export default function SobrePage() {
  return (
    <div className="pt-16">
      <About />
      <EngineeringPillars />
      <TechStack />
    </div>
  );
}