import SkillCard from "./SkillCard";

const skills = [
  { name: "React.js", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 88, category: "Frontend" },
  { name: "Python", level: 85, category: "Backend" },
  { name: "Django", level: 80, category: "Backend" },
  { name: "Node.js", level: 75, category: "Backend" },
  { name: "MySQL", level: 78, category: "Database" },
  { name: "MongoDB", level: 80, category: "Database" },
  { name: "Docker", level: 70, category: "DevOps" },
];

export default function SkillsMatrix() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {skills.map((skill) => (
        <SkillCard key={skill.name} {...skill} />
      ))}
    </div>
  );
}