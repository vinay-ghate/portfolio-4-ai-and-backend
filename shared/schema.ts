// Shared content types for the static portfolio data.

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  link: string | null;
  /** Live site or demo, if there is one. */
  demo?: string;
  /** Longer detail shown in the Details dialog. */
  highlights?: string[];
}
