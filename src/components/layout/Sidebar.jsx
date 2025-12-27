import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "About", path: "/about" },
  { label: "Skills", path: "/skills" },
  { label: "Architecture", path: "/architecture" },
  { label: "Projects", path: "/projects" },
  { label: "Metrics", path: "/metrics" },
  { label: "Resume", path: "/resume" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-panel border-r border-white/10 p-4">
      <h1 className="text-xl font-bold text-neon mb-8">
        DevOS
      </h1>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `
              block px-3 py-2 rounded-md transition
              ${isActive
                ? "text-neon bg-white/10 neon-glow"
                : "text-white/70 hover:text-neon hover:bg-white/10"}
              `
            }
          >
            <motion.div
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {item.label}
            </motion.div>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}