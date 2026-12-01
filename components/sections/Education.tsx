import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { educations, languages } from "@/data/portfolio";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="scroll-mt-28 py-section"
    >
      <Container className="flex flex-col gap-6">
        <SectionHeading id="education-title">Education</SectionHeading>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {educations.map((edu) => (
            <li key={edu.id} className="flex">
              <Card className="flex w-full flex-col gap-2">
                <h3 className="text-xl font-semibold text-heading">{edu.degree}</h3>
                <p className="text-[15px]">{edu.institution}</p>
                <p className="text-[15px]">
                  {edu.university} <span aria-hidden="true">|</span>{" "}
                  <time>{edu.year}</time>
                </p>
              </Card>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-heading">Languages</h3>
          <ul className="flex flex-col gap-1">
            {languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
