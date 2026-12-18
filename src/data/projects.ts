import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export function caseStudyPath(project: Project): string | undefined {
  if (project.body?.trim()) return `/projects/${project.id}`;
}

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  for (const { id } of projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error(`Invalid project slug: ${id}`);
  }
  const orders = new Set(projects.map(({ data }) => data.order));
  if (orders.size !== projects.length) throw new Error('Project display orders must be unique.');
  return projects.sort((a, b) => a.data.order - b.data.order);
}
