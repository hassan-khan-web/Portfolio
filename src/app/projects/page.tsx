import ProjectsClient from './ProjectsClient';
import { client } from '@/sanity/lib/client';
import { projectsQuery } from '@/sanity/lib/queries';

export const revalidate = 0; // Disable cache so it updates immediately when new projects are published

export default async function ProjectsPage() {
  const allProjects = await client.fetch(projectsQuery);

  return <ProjectsClient allProjects={allProjects} />;
}
