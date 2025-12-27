import ResumeViewer from "../components/resume/ResumeViewer";
import PageTransition from "../components/motion/PageTransition";

export default function Resume() {
  return (
    <PageTransition>
      <h2 className="text-2xl font-semibold mb-6">
        Resume
      </h2>

      <ResumeViewer />
    </PageTransition>
  );
}