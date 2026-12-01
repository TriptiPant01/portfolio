import Image from "next/image";
import { Mail } from "lucide-react";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import GithubIcon from "@/components/ui/GithubIcon";
import { profile } from "@/data/portfolio";

const socialLinkClass =
  "grid size-11 place-items-center rounded-full border border-border text-body transition-colors hover:border-primary hover:text-heading";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-section pt-20 md:pt-22"
    >
      <Container className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-4 animate-fade-up lg:col-span-7">
          <p className="inline-flex w-fit max-w-full items-center gap-2 rounded-pill border border-border bg-surface px-4 py-1.5 text-sm font-medium text-body">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
            {profile.title} · {profile.location}
          </p>

          <h1 id="hero-title" className="text-display font-bold text-heading">
            {profile.name}
          </h1>

          <p className="max-w-xl text-lg">{profile.heroIntro}</p>

          <div className="flex flex-wrap gap-4">
            <Button href="#projects">See my works</Button>
            <Button href="#contact" variant="secondary">
              Contact me
            </Button>
          </div>

          <ul className="flex items-center gap-3" aria-label="Social links">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className={socialLinkClass}
              >
                <GithubIcon />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} aria-label="Email Tripti Pant" className={socialLinkClass}>
                <Mail size={20} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up lg:col-span-5 lg:max-w-sm lg:justify-self-end">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-image border border-border">
            <Image
              src="/tripti-headshot.jpg"
              alt="Portrait of Tripti Pant"
              fill
              priority
              sizes="(min-width: 1024px) 384px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -top-4 left-4 max-w-[15rem] rounded-card border border-border bg-surface p-5 shadow-card md:-left-8 md:top-8">
            <p className="text-sm text-heading">Hi, I&apos;m Tripti.</p>
            <p className="mt-1 text-sm">Based in {profile.location}.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
