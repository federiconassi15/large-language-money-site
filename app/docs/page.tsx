import { DocsContent } from "@/components/docs/DocsContent";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata = {
  title: "Documentation | LLM — Large Language Money",
  description: "Guides for beginners and advanced developers using LLM.",
};

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <DocsContent />
      <Footer />
    </>
  );
}
