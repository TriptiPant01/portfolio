export type NavItem = {
  label: string;
  /** Section id on the page, without the leading "#". */
  sectionId: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  description: string;
  /** Longer text shown behind the "Read more" toggle. */
  details?: string;
  technologies: string[];
  /** Real URLs only. Leave empty to hide link buttons. */
  links: ProjectLink[];
  /** Path under /public, or null to show a placeholder. */
  image: string | null;
  imageAlt: string;
  status?: "in-progress";
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  dates: string;
  achievements: string[];
  technologies: string[];
};

export type Education = {
  id: string;
  degree: string;
  institution: string;
  university: string;
  year: string;
};

export type Profile = {
  name: string;
  title: string;
  location: string;
  email: string;
  github: string;
  summary: string;
  aboutNote: string;
  heroIntro: string;
};
