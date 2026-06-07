import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const roadmap = [
  {
    week: "Week 1",
    title: "Project Setup",
    description:
      "Initialize project, setup React, Tailwind CSS, routing, and deployment pipeline.",
  },
  {
    week: "Week 2",
    title: "Frontend Development",
    description:
      "Build Landing Page, Discovery Flow, Architecture Dashboard, and Roadmap UI.",
  },
  {
    week: "Week 3",
    title: "AI Integration",
    description:
      "Integrate FastAPI backend, Azure OpenAI, and project generation workflow.",
  },
  {
    week: "Week 4",
    title: "Testing & Deployment",
    description:
      "Bug fixing, performance optimization, deployment, and final demo preparation.",
  },
];

export default function RoadmapPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const generateTasks = () => {
    setLoading(true);

    setTimeout(() => {
      navigate("/tasks");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-4">
          Project Roadmap
        </h1>

        <div className="mb-10">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>75%</span>
          </div>

          <div className="w-full bg-white/10 h-2 rounded-full">
            <div className="bg-blue-500 h-2 rounded-full w-3/4"></div>
          </div>
        </div>

        <div className="space-y-6">
          {roadmap.map((phase) => (
            <div
              key={phase.week}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <div className="text-blue-400 font-semibold">
                {phase.week}
              </div>

              <h2 className="text-2xl font-bold mt-2">
                {phase.title}
              </h2>

              <p className="text-gray-400 mt-3">
                {phase.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          {loading && (
            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"></div>
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce [animation-delay:200ms]"></div>
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce [animation-delay:400ms]"></div>

              <span className="text-gray-400">
                ForgeAI is generating tasks...
              </span>
            </div>
          )}

          <button
            onClick={generateTasks}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Tasks"}
          </button>
        </div>
      </div>
    </div>
  );
}