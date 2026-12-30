export interface Link {
  label: string;
  url: string;
}

export interface Image {
  src: string;
  alt: string;
  width: number;
  height: number;
  // There's also a 700px wide version, named <src>-700.webp
  small?: boolean;
  caption?: string;
}

export interface ProjectSection {
  title: string;
  paragraphs?: string[];
  list?: string[];
  items?: { title: string; text: string }[];
  code?: string;
}

export interface Project {
  id: string;
  title: string;
  // Says what it is to someone who only sees a search result
  seoTitle: string;
  subtitle: string;
  period: string;
  technologies: string[];
  // One or two sentences: project cards, search results and llms.txt
  summary: string;
  intro: string[];
  // Set for projects people can use, so search engines know it's software
  software?: { type: 'SoftwareApplication' | 'WebApplication'; os: string };
  links: Link[];
  images: Image[];
  sections: ProjectSection[];
}

export interface Site {
  name: string;
  url: string;
  text: string;
  image: Image;
}

export interface WorkStory {
  title: string;
  used: string;
  paragraphs: string[];
}

export interface WorkExperience {
  company: string;
  role: string;
  period: string;
  location: string;
  intro: string;
  sites: Site[];
  stories: WorkStory[];
}

// A large block with a picture in the "rest of the time" half
export interface Feature {
  title: string;
  paragraphs: string[];
  image: Image;
  links: Link[];
}

export interface SideItem {
  title: string;
  text: string;
  links?: Link[];
}

export interface CvData {
  name: string;
  title: string;
  phone: string;
  email: string;
  website: string;
  github: string;
  linkedin: string;
  location: string;
  overview: string;
  skills: {
    webFrontend: string[];
    qaDebugging: string[];
    infrastructureDevOps: string[];
    platformsDatabases: string[];
    scriptingLogic: string[];
    productivityTracking: string[];
  };
  experience: {
    company: string;
    role: string;
    period: string;
    location: string;
    highlights: string[];
  }[];
  technicalProjects: {
    name: string;
    period: string;
    tech: string;
    highlights: string[];
  }[];
  leadershipExperience: {
    title: string;
    context: string;
    period: string;
    highlights: string[];
  }[];
  languages: {
    language: string;
    level: string;
  }[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    academicYear?: string;
    description?: string;
  }[];
  references: string;
}
