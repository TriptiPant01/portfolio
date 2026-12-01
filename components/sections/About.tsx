import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Tag from "@/components/ui/Tag";
import { profile, skillGroups } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-28 py-section"
    >
      <Container className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <SectionHeading id="about-title">
            Building cross-platform apps and modern web platforms
          </SectionHeading>
          <p className="text-lg">{profile.summary}</p>
          <p className="text-lg">{profile.aboutNote}</p>
          <div>
            <Button href="#projects">See my works</Button>
          </div>
        </div>

        <div id="skills" className="scroll-mt-28 lg:col-span-7">
          <Card className="flex flex-col gap-5">
            <h3 className="text-2xl font-semibold text-heading">Skills</h3>
            {skillGroups.map((group) => (
              <div key={group.category} className="flex flex-col gap-3">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-heading">
                  {group.category}
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="max-w-full">
                      <Tag>{item}</Tag>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Card>
        </div>
      </Container>
    </section>
  );
}
