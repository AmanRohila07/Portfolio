import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";

import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Architecture from "./pages/Architecture";
import Projects from "./pages/Projects";
import Metrics from "./pages/Metrics";
import Resume from "./pages/Resume";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/metrics" element={<Metrics />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;