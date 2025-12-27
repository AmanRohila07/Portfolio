import MetricsGrid from "../components/metrics/MetricsGrid";
import MetricsChart from "../components/metrics/MetricsChart";

export default function Metrics() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">
        Engineering Metrics
      </h2>

      <MetricsGrid />

      <div className="mt-6">
        <MetricsChart />
      </div>
    </div>
  );
}