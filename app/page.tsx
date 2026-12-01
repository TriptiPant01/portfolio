import About from "@/components/sections/About";
import AutomationProjects from "@/components/sections/AutomationProjects";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <AutomationProjects />
      <Education />
      <Contact />
    </main>
  );
}
