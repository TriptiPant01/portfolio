"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import Card from "@/components/ui/Card";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import Tag from "@/components/ui/Tag";
import type { Project } from "@/types/portfolio";

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
};

function ProjectImage({ project, priority }: { project: Project; priority: boolean }) {
  if (!project.image) {
    return <ImagePlaceholder label={project.imageAlt} className="aspect-[4/3] w-full" />;
  }
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-image">
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
        loading={priority ? "eager" : "lazy"}
      />
    </div>
  );
}

export default function ProjectCard({ project, priority = false }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  return (
    <Card padded={false} className="flex w-full flex-col overflow-hidden">
      <div className="p-2">
        <ProjectImage project={project} priority={priority} />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 pb-4 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-semibold text-heading">{project.name}</h3>
          {project.status === "in-progress" && (
            <span className="rounded-pill bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
              In progress
            </span>
          )}
        </div>
        <p className="text-[15px]">{project.description}</p>
        {project.details && (
          <div>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={detailsId}
              onClick={() => setExpanded((value) => !value)}
              className="inline-flex min-h-11 items-center gap-1 rounded-pill text-base font-semibold text-primary transition-colors hover:text-primary-hover"
            >
              {expanded ? "Show less" : "Read more"}
              <ChevronDown
                size={18}
                aria-hidden="true"
                className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
              />
            </button>
            <p id={detailsId} hidden={!expanded} className="pt-2 text-[15px]">
              {project.details}
            </p>
          </div>
        )}
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.technologies.map((tech) => (
            <li key={tech} className="max-w-full">
              <Tag>{tech}</Tag>
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <ul className="flex flex-wrap gap-3 pt-1">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label}: ${project.name} (opens in a new tab)`}
                  className="inline-flex min-h-11 items-center gap-1 rounded-pill text-base font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  {link.label}
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}
