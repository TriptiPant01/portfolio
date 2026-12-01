import Container from "@/components/ui/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { automationProjects } from "@/data/portfolio";

export default function AutomationProjects() {
  return (
    <section
      id="automation"
      aria-labelledby="automation-title"
      className="scroll-mt-28 py-section"
    >
      <Container className="flex flex-col gap-6">
        <SectionHeading id="automation-title">Automation projects</SectionHeading>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {automationProjects.map((project) => (
            <li key={project.id} className="flex">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
