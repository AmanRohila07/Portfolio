export default function Topbar() {
  return (
    <header className="
      h-14 px-6 flex items-center justify-between
      bg-panel/80 backdrop-blur
      border-b border-white/10
    ">
      <div className="flex items-center gap-2 text-sm text-green-400">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
        System Online
      </div>

      <div className="text-sm text-white/60">
        Full Stack Engineer
      </div>
    </header>
  );
}