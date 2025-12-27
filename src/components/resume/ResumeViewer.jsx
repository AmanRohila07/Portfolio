import resumePdf from "../../assets/Aman-Resume.pdf";

export default function ResumeViewer() {
  return (
    <div className="glass rounded-lg p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-neon mb-2">
          Resume Snapshot
        </h3>

        <ul className="list-disc list-inside text-white/70 space-y-1">
          <li>4+ years experience as Full Stack Engineer</li>
          <li>React, Python, Django, Node.js, Docker</li>
          <li>Enterprise projects (Adobe, CaratLane)</li>
          <li>Performance & scalability focused</li>
        </ul>
      </div>

      <div className="flex gap-4">
        <a
          href={resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded bg-neon text-black font-medium hover:opacity-90"
        >
          View Resume
        </a>

        <a
          href={resumePdf}
          download
          className="px-4 py-2 rounded border border-neon text-neon hover:bg-neon hover:text-black transition"
        >
          Download PDF
        </a>
      </div>
    </div>
  );
}
