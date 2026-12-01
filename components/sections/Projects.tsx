import Container from "@/components/ui/Container";
import ProjectCard from "@/components/ui/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-28 py-section"
    >
      <Container className="flex flex-col gap-6">
        <SectionHeading id="projects-title">Selected projects</SectionHeading>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <li key={project.id} className="flex">
              <ProjectCard project={project} priority={index < 3} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
