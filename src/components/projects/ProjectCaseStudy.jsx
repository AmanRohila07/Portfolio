export default function ProjectCaseStudy({ project, onBack }) {
  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="text-sm text-neon hover:underline"
      >
        ← Back to Projects
      </button>

      <div className="glass rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-neon mb-4">
          {project.title}
        </h2>

        <Section title="Problem">
          {project.problem}
        </Section>

        <Section title="Solution">
          {project.solution}
        </Section>

        <Section title="Architecture">
          {project.architecture}
        </Section>

        <Section title="Impact">
          <ul className="list-disc list-inside text-white/70">
            {project.impact.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </Section>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="mb-4">
      <h3 className="text-lg font-semibold text-neon mb-2">
        {title}
      </h3>
      <p className="text-white/70">{children}</p>
    </div>
  );
}