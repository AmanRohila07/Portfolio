export default function MetricCard({ label, value, note }) {
  return (
    <div className="glass rounded-lg p-5 hover:neon-glow transition">
      <h4 className="text-sm text-white/60 mb-1">{label}</h4>
      <p className="text-2xl font-bold text-neon">{value}</p>
      {note && (
        <p className="text-xs text-white/60 mt-2">{note}</p>
      )}
    </div>
  );
}