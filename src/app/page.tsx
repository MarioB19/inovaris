import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { Categories } from "@/components/Categories";
import { Benefits } from "@/components/Benefits";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { AuthorityManifesto } from "@/components/AuthorityManifesto";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <Categories />
      <Benefits />
      <ProcessTimeline />
      <FeaturedProducts />
      <AuthorityManifesto />
      <FaqSection />
      <Footer />
    </main>
  );
}
