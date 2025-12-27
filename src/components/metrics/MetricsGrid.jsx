import MetricCard from "./MetricCard";

export default function MetricsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      <MetricCard
        label="Performance Improvement"
        value="+30%"
        note="Optimized frontend & APIs"
      />
      <MetricCard
        label="User Engagement"
        value="+25%"
        note="UX & UI enhancements"
      />
      <MetricCard
        label="Bug Reduction"
        value="-35%"
        note="Code refactoring & testing"
      />
      <MetricCard
        label="On-time Delivery"
        value="100%"
        note="Agile & sprint planning"
      />
    </div>
  );
}
