import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { OtherProjects } from "@/components/sections/OtherProjects";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { Education, Certificates } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProject />
        <OtherProjects />
        <GitHubSection />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
