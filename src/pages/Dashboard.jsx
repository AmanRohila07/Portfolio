import PageTransition from "../components/motion/PageTransition";

export default function Dashboard() {
  return (
    <PageTransition>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      <p className="text-white/60">
        System overview and quick stats.
      </p>
    </PageTransition>
  );
}