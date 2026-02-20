export interface PersonSummary {
  id: number;
  firstName: string;
  lastName: string;
  profession: string;
  location: string;
  active: boolean;
  contactLinks: ContactLink[];
  projectCount: number;
}

export interface PersonDetail {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  bio: string;
  profession: string;
  location: string;
  active: boolean;
  contactLinks: ContactLink[];
  projectCount: number;
}

export interface ContactLink {
  id: number;
  name: string;
  url: string;
}

export interface PersonStatus {
  id: number;
  firstName: string;
  lastName: string;
  active: boolean;
  message: string;
}

export interface PersonProjects {
  personId: number;
  personName: string;
  active: boolean;
  filterApplied: boolean;
  minCost: number | null;
  projectCount: number;
  projects: Project[];
}

export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string;
  status: string;
  cost: number;
  startDate: string;
  endDate: string | null;
  projectLink: ProjectLink;
}

export interface ProjectLink {
  name: string;
  url: string;
}
