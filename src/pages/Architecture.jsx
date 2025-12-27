import { useState } from "react";
import ArchitectureGraph from "../components/architecture/ArchitectureGraph";
import NodeDetails from "../components/architecture/NodeDetails";
import PageTransition from "../components/motion/PageTransition";
export default function Architecture() {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <PageTransition>
      <h2 className="text-2xl font-semibold mb-6">
        System Architecture
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <ArchitectureGraph onSelect={setSelectedNode} />
        </div>

        <NodeDetails selected={selectedNode} />
      </div>
    </PageTransition>
  );
}