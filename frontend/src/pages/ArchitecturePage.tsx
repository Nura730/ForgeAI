import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { Monitor, Server, Database, Cloud } from "lucide-react";

const architecture = [
  {
    title: "Frontend",
    icon: Monitor,
    items: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    icon: Server,
    items: ["FastAPI", "Azure OpenAI"],
  },
  {
    title: "Database",
    icon: Database,
    items: ["Supabase"],
  },
  {
    title: "Deployment",
    icon: Cloud,
    items: ["Vercel", "Azure"],
  },
];

export default function ArchitecturePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const generateRoadmap = () => {
    setLoading(true);

    setTimeout(() => {
      navigate("/roadmap");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-4">
          Architecture Dashboard
        </h1>

        <div className="mb-10">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>50%</span>
          </div>

          <div className="w-full bg-white/10 h-2 rounded-full">
            <div className="bg-blue-500 h-2 rounded-full w-1/2"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {architecture.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <Icon size={24} />
                  <h2 className="text-xl font-semibold">
                    {section.title}
                  </h2>
                </div>

                <div className="space-y-3">
                  {section.items.map((item) => (
                    <div
                      key={item}
                      className="bg-white/5 rounded-lg p-3"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          {loading && (
            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"></div>
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce [animation-delay:200ms]"></div>
              <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce [animation-delay:400ms]"></div>

              <span className="text-gray-400">
                ForgeAI is generating roadmap...
              </span>
            </div>
          )}

          <button
            onClick={generateRoadmap}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Roadmap"}
          </button>
        </div>
      </div>
    </div>
  );
}