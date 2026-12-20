import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SocialRail } from "@/components/layout/SocialRail";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { AiLab } from "@/components/sections/AiLab";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* Vertical social rail — decorative duplication of the footer links. */}
      <div className="fixed top-1/2 right-5 z-[90] hidden -translate-y-1/2 xl:block">
        <SocialRail />
      </div>

      <main id="main-content" className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <AiLab />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
