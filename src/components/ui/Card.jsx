import { motion } from "framer-motion";

export default function Card({ title, children }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="glass rounded-lg p-5"
    >
      {title && (
        <h3 className="text-lg font-semibold mb-3 text-neon">
          {title}
        </h3>
      )}
      {children}
    </motion.div>
  );
}