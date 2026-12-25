import type { Metadata } from "next";
import Projects from "@/components/Projects";
import Websites from "@/components/Websites";

export const metadata: Metadata = {
  title: "Work — DeShaun Holden",
  description: "Apps in daily use and websites I've built for real businesses.",
};

export default function Page() {
  return (
    <main className="pt-16">
      <Projects />
      <Websites />
    </main>
  );
}
