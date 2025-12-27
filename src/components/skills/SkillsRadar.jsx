import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

const data = [
  { subject: "Frontend", value: 90 },
  { subject: "Backend", value: 85 },
  { subject: "Database", value: 80 },
  { subject: "DevOps", value: 70 },
  { subject: "System Design", value: 75 },
];

export default function SkillsRadar() {
  return (
    <div className="glass rounded-lg p-4 h-[320px]">
      <h3 className="text-lg font-semibold text-neon mb-3">
        Skill Distribution
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: "#cbd5f5", fontSize: 12 }}
          />
          <Radar
            dataKey="value"
            stroke="#00f6ff"
            fill="#00f6ff"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}