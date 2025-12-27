import { useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectCaseStudy from "./ProjectCaseStudy";

const projects = [
  {
    title: "Adobe Commerce Platform",
    shortDesc: "Enterprise-scale e-commerce platform for global users.",
    tech: ["React", "Magento", "REST APIs", "Docker"],
    problem:
      "The platform had performance bottlenecks and slow page loads under high traffic.",
    solution:
      "Optimized React components, improved API calls, and introduced caching strategies.",
    architecture:
      "React frontend, Magento backend, REST APIs, Dockerized services.",
    impact: [
      "Reduced page load time by 30%",
      "Improved user engagement by 25%",
      "Stabilized production deployments",
    ],
  },
  {
    title: "CaratLane Web Application",
    shortDesc: "Customer-facing e-commerce experience for jewelry retail.",
    tech: ["React", "Redux", "Node.js"],
    problem:
      "Inconsistent UI behavior and slow data updates impacted user experience.",
    solution:
      "Refactored UI components and optimized Redux state management.",
    architecture:
      "React + Redux frontend with Node.js APIs.",
    impact: [
      "Improved UI consistency",
      "Reduced bugs by 35%",
      "Faster real-time updates",
    ],
  },
];

export default function ProjectList() {
  const [selectedProject, setSelectedProject] = useState(null);

  if (selectedProject) {
    return (
      <ProjectCaseStudy
        project={selectedProject}
        onBack={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.title}
          project={project}
          onSelect={setSelectedProject}
        />
      ))}
    </div>
  );
}