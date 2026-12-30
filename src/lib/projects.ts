import { getCollection, type CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;

/** Newest first. */
const byStartDate = (a: Project, b: Project) =>
  b.data.startDate.valueOf() - a.data.startDate.valueOf();

/** Lowest `order` first; projects without one go last, newest first. */
const byOrder = (a: Project, b: Project) =>
  (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || byStartDate(a, b);

/**
 * All projects: pinned ones first (by `order`), then the rest newest first.
 * Drafts are hidden in production builds.
 */
export async function getPublishedProjects() {
  const projects = await getCollection('projects', ({ data }) => {
    return import.meta.env.PROD ? !data.draft : true;
  });

  const pinned = projects.filter((project) => project.data.pinned).toSorted(byOrder);
  const rest = projects.filter((project) => !project.data.pinned).toSorted(byStartDate);

  return [...pinned, ...rest];
}

/** Pinned projects for the homepage, by `order`. */
export async function getPinnedProjects() {
  const projects = await getPublishedProjects();
  return projects.filter((project) => project.data.pinned);
}

export const statusLabels = {
  active: 'Active',
  maintained: 'Maintained',
  archived: 'Archived',
} as const;
