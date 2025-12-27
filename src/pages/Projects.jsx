import ProjectList from "../components/projects/ProjectList";
import PageTransition from "../components/motion/PageTransition";

export default function Projects() {
  return (
    <PageTransition>
      <h2 className="text-2xl font-semibold mb-6">
        Projects & Case Studies
      </h2>

      <ProjectList />
    </PageTransition>
  );
}