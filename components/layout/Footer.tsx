"use client";

import { Mail } from "lucide-react";
import { useSyncExternalStore } from "react";
import Container from "@/components/ui/Container";
import GithubIcon from "@/components/ui/GithubIcon";
import { navItems, profile } from "@/data/portfolio";

function subscribeNoop() {
  return () => {};
}

export default function Footer() {
  // Read on the client so the static build does not depend on the build date.
  const year = useSyncExternalStore(
    subscribeNoop,
    () => new Date().getFullYear(),
    () => null,
  );
  return (
    <footer className="border-t border-border py-6">
      <Container className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="font-semibold text-heading">{profile.name}</p>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <li key={item.sectionId}>
                <a href={`#${item.sectionId}`} className="inline-flex min-h-11 items-center hover:text-heading">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex items-center gap-3">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-heading"
            >
              <GithubIcon />
            </a>
          </li>
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Tripti Pant"
              className="grid size-11 place-items-center rounded-full border border-border hover:border-primary hover:text-heading"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </li>
        </ul>

        <p className="text-sm">© {year ?? ""} {profile.name}</p>
      </Container>
    </footer>
  );
}
