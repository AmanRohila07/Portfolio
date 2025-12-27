const details = {
  frontend: {
    title: "Frontend (React)",
    desc: "Built with React, Tailwind CSS, reusable components, and optimized rendering.",
  },
  backend: {
    title: "Backend Services",
    desc: "REST APIs built using Python / Node.js with authentication and business logic.",
  },
  database: {
    title: "Database Layer",
    desc: "MySQL & MongoDB for transactional and document-based storage.",
  },
  devops: {
    title: "DevOps & CI/CD",
    desc: "Dockerized services with CI/CD pipelines and production deployments.",
  },
};

export default function NodeDetails({ selected }) {
  if (!selected) {
    return (
      <div className="glass p-4 rounded-lg text-white/60">
        Click a system component to view details.
      </div>
    );
  }

  return (
    <div className="glass p-4 rounded-lg">
      <h3 className="text-lg font-semibold text-neon mb-2">
        {details[selected].title}
      </h3>
      <p className="text-white/70">
        {details[selected].desc}
      </p>
    </div>
  );
}