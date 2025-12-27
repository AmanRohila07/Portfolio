import { useState } from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import "reactflow/dist/style.css";

const initialNodes = [
  {
    id: "frontend",
    position: { x: 250, y: 0 },
    data: { label: "Frontend (React)" },
    style: {
      background: "#111827",
      color: "#00f6ff",
      border: "1px solid #00f6ff",
    },
  },
  {
    id: "backend",
    position: { x: 250, y: 120 },
    data: { label: "Backend (Python / Node)" },
    style: {
      background: "#111827",
      color: "#00f6ff",
      border: "1px solid #00f6ff",
    },
  },
  {
    id: "database",
    position: { x: 250, y: 240 },
    data: { label: "Database (MySQL / MongoDB)" },
    style: {
      background: "#111827",
      color: "#00f6ff",
      border: "1px solid #00f6ff",
    },
  },
  {
    id: "devops",
    position: { x: 250, y: 360 },
    data: { label: "CI/CD + Docker" },
    style: {
      background: "#111827",
      color: "#00f6ff",
      border: "1px solid #00f6ff",
    },
  },
];

const initialEdges = [
  { id: "e1", source: "frontend", target: "backend" },
  { id: "e2", source: "backend", target: "database" },
  { id: "e3", source: "database", target: "devops" },
];

export default function ArchitectureGraph({ onSelect }) {
  const [nodes] = useState(initialNodes);
  const [edges] = useState(initialEdges);

  return (
    <div className="h-[500px] glass rounded-lg">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={(_, node) => onSelect(node.id)}
        fitView
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}