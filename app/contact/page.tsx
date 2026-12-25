import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact — DeShaun Holden",
  description: "Get in touch about a website, a web app or an AI team setup.",
};

export default function Page() {
  return (
    <main className="pt-16">
      <Contact />
    </main>
  );
}
