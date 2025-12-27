export default function ProjectCard({ project, onSelect }) {
  return (
    <div
      onClick={() => onSelect(project)}
      className="glass rounded-lg p-5 cursor-pointer
                 hover:neon-glow transition"
    >
      <h3 className="text-lg font-semibold text-neon mb-2">
        {project.title}
      </h3>

      <p className="text-white/70 text-sm mb-3">
        {project.shortDesc}
      </p>

      <div className="flex flex-wrap gap-2 text-xs">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-1 rounded bg-white/10 text-white/70"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}