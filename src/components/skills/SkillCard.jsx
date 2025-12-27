export default function SkillCard({ name, level, category }) {
  return (
    <div className="glass rounded-lg p-4 hover:neon-glow transition">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold text-white">{name}</h4>
        <span className="text-xs text-white/60">{category}</span>
      </div>

      <div className="w-full bg-white/10 rounded-full h-2">
        <div
          className="bg-neon h-2 rounded-full"
          style={{ width: `${level}%` }}
        />
      </div>

      <p className="text-xs text-white/60 mt-2">
        Proficiency: {level}%
      </p>
    </div>
  );
}