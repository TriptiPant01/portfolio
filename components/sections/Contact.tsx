import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-28 py-section"
    >
      <Container>
        <Card className="flex flex-col items-start gap-4 md:p-8">
          <SectionHeading id="contact-title">Let&apos;s create something exceptional</SectionHeading>
          <p className="max-w-xl text-lg">
            Have an app, a web platform or an automation workflow in mind? Send me an email or
            check out my code on GitHub.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button href={`mailto:${profile.email}`}>Email me</Button>
            <Button href={profile.github} variant="secondary" external>
              View GitHub
            </Button>
          </div>
        </Card>
      </Container>
    </section>
  );
}
