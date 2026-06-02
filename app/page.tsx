import { HomeRouteLogger } from "@/components/debug/HomeRouteLogger";
import { AdultsSection } from "@/components/AdultsSection";
import { CTABanner } from "@/components/CTABanner";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { PaperTrading } from "@/components/PaperTrading";
import { StudentAcademy } from "@/components/StudentAcademy";
import { Subscription } from "@/components/Subscription";
import { Testimonials } from "@/components/Testimonials";

export default function Home() {
  // #region agent log
  fetch("http://127.0.0.1:7601/ingest/cb578553-d5b1-4dec-831d-4a50620d66e8", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "48caf7",
    },
    body: JSON.stringify({
      sessionId: "48caf7",
      runId: "debug-initial",
      hypothesisId: "H-home-server-render",
      location: "app/page.tsx:Home",
      message: "Home server component render reached",
      data: {},
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion

  return (
    <>
      <HomeRouteLogger />
      <Navbar />
      <main>
        <Hero />
        <AdultsSection />
        <PaperTrading />
        <StudentAcademy />
        <HowItWorks />
        <Subscription />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
