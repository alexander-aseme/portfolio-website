import { pageMetadata } from '@/app/siteMetadata';
import { projects } from '../projectsData';

// The page itself is a client component, which can't export metadata.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {};
  }

  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: project.link,
  });
}

export default function ProjectLayout({ children }) {
  return children;
}
