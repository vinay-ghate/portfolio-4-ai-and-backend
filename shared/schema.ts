// Shared content types for the static portfolio data.

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  link: string | null;
}
