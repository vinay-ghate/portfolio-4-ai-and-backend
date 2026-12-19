import { render, screen } from "@testing-library/react";
import { ProjectModal } from "./ProjectModal";
import { portfolioData } from "@/data/portfolio-data";

const projects = portfolioData.projects;

describe("portfolio projects data", () => {
  it("lists 14 projects with unique ids", () => {
    expect(projects).toHaveLength(14);
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
  });

  it("gives every project a long description, highlights and a tech stack", () => {
    for (const p of projects) {
      expect(p.description.length).toBeGreaterThan(120);
      expect(p.highlights?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(p.techStack.length).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("ProjectModal", () => {
  it("shows the highlights, live demo and GitHub links of the selected project", () => {
    const index = projects.findIndex((p) => p.demo && p.link);
    const project = projects[index];
    render(<ProjectModal projects={projects} startIndex={index} onClose={() => {}} />);

    expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    for (const point of project.highlights ?? []) {
      expect(screen.getByText(point)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: /live demo/i })).toHaveAttribute("href", project.demo);
    expect(screen.getByRole("link", { name: /view on github/i })).toHaveAttribute("href", project.link);
  });

  it("hides the GitHub link for a project without a public repo", () => {
    const index = projects.findIndex((p) => !p.link);
    render(<ProjectModal projects={projects} startIndex={index} onClose={() => {}} />);

    expect(screen.queryByRole("link", { name: /view on github/i })).not.toBeInTheDocument();
  });
});
