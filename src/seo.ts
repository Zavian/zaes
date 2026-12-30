import { projects } from './content/projects';
import { Project } from './types';

export const SITE_URL = 'https://zaes.dev';

export interface Route {
  path: string;
  title: string;
  description: string;
  // Social preview, 1200x630
  image: string;
  imageAlt: string;
  project?: Project;
}

const HOME_TITLE = 'Emanuele Sbabo | Web Developer & QA Analyst in Leiden';
const HOME_DESCRIPTION =
  'Web developer and QA analyst in Leiden. I keep the websites, 100+ domains and live webinars of an international machinery group running.';

export const routes: Route[] = [
  { path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION, image: '/images/og-home.jpg', imageAlt: 'Emanuele Sbabo, web developer and QA analyst' },
  ...projects.map((project) => ({
    path: `/projects/${project.id}`,
    title: `${project.seoTitle} | Emanuele Sbabo`,
    description: project.summary,
    image: `/images/og-${project.id}.jpg`,
    imageAlt: `${project.title}. ${project.subtitle}`,
    project,
  })),
];

// Old addresses that still have links pointing at them
export const redirects = [
  { path: '/cv', to: '/cv.pdf' },
  { path: '/projects/campaigns', to: '/projects/aclorth' },
];
