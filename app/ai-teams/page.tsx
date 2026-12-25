import type { Metadata } from "next";
import AITeam from "@/components/AITeam";

export const metadata: Metadata = {
  title: "AI Team Setup — DeShaun Holden",
  description: "Get an AI coding team set up on your project: roles, rules, safety checks and training.",
};

export default function Page() {
  return (
    <main className="pt-16">
      <AITeam />
    </main>
  );
}
