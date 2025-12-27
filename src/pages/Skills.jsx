import SkillsMatrix from "../components/skills/SkillsMatrix";
import SkillsRadar from "../components/skills/SkillsRadar";
import PageTransition from "../components/motion/PageTransition";
export default function Skills() {
  return (
    <PageTransition>
      <h2 className="text-2xl font-semibold mb-6">
        Skills & Expertise
      </h2>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        <div className="xl:col-span-2">
          <SkillsMatrix />
        </div>

        <SkillsRadar />
      </div>
    </PageTransition>
  );
}