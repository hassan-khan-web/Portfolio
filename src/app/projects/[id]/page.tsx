import { client } from '@/sanity/lib/client';
import { projectByIdQuery } from '@/sanity/lib/queries';
import ProjectDetailClient from './ProjectDetailClient';

export const revalidate = 0; // Disable cache so it updates immediately when new projects are published

export default async function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = await client.fetch(projectByIdQuery, { id: params.id });

  return <ProjectDetailClient project={project} />;
}
