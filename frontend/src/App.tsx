import { Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import CreateProjectPage from "./pages/CreateProjectPage";
import DiscoveryPage from "./pages/DiscoveryPage";
import ArchitecturePage from "./pages/ArchitecturePage";
import RoadmapPage from "./pages/RoadmapPage";
import TasksPage from "./pages/TaskPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/create" element={<CreateProjectPage />} />
      <Route path="/discovery" element={<DiscoveryPage />} />
      <Route path="/architecture" element={<ArchitecturePage />} />
      <Route path="/roadmap" element={<RoadmapPage />} />
      <Route path="/tasks" element={<TasksPage />} />
    </Routes>
  );
}