import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "Before", performance: 60 },
  { name: "After", performance: 90 },
];

export default function MetricsChart() {
  return (
    <div className="glass rounded-lg p-5 h-[280px]">
      <h3 className="text-lg font-semibold text-neon mb-4">
        Performance Optimization
      </h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#cbd5f5" />
          <YAxis stroke="#cbd5f5" />
          <Tooltip />
          <Bar dataKey="performance" fill="#00f6ff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}