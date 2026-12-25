import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services & Pricing — DeShaun Holden",
  description: "Business websites, web applications, online ordering and ongoing maintenance.",
};

export default function Page() {
  return (
    <main className="pt-16">
      <Services />
    </main>
  );
}
