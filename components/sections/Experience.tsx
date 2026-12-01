import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-28 py-section"
    >
      <Container className="flex flex-col gap-6">
        <SectionHeading id="experience-title">Experience</SectionHeading>

        <ol className="flex flex-col gap-4">
          {experiences.map((job) => (
            <li key={job.id}>
              <Card className="flex flex-col gap-3">
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-xl font-semibold text-heading">{job.role}</h3>
                  <p className="text-[15px]">
                    {job.company} <span aria-hidden="true">|</span>{" "}
                    <time>{job.dates}</time>
                  </p>
                </div>
                <ul className="flex list-disc flex-col gap-1 pl-5 text-[15px]">
                  {job.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
                {job.technologies.length > 0 && (
                  <ul className="flex flex-wrap gap-2 pt-2">
                    {job.technologies.map((tech) => (
                      <li key={tech} className="max-w-full">
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
