import { mediterraDiet } from "@/content/projects/mediterra-diet";
import type { Project } from "@/content/projects/types";

/**
 * Every published project, in display order (the first one is featured).
 * To add a project: create its folder next to `mediterra-diet`, then list it
 * here. Its card, case study, metadata and sitemap entries follow from this.
 */
export const projects: Project[] = [mediterraDiet];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project to continue to, or undefined while there is only one. */
export function getNextProject(slug: string): Project | undefined {
  if (projects.length < 2) return undefined;

  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
