import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

export default function CreateProjectPage() {
  const navigate = useNavigate();

  const [idea, setIdea] = useState("");

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-24">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-bold">
            Create Your Project
          </h1>

          <p className="text-gray-400 mt-4">
            Describe your idea and ForgeAI will generate
            a complete software development plan.
          </p>
        </motion.div>

        <div className="mt-12">

          <label className="block mb-4 text-lg">
            Project Idea
          </label>

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Build an AI Travel Planning Platform..."
            className="
            w-full
            h-64
            rounded-2xl
            bg-white/5
            border
            border-white/10
            p-6
            outline-none
            resize-none
            text-lg
            "
          />

          <button
            onClick={() => navigate("/discovery")}
            className="
            mt-8
            bg-blue-600
            hover:bg-blue-700
            px-8
            py-4
            rounded-xl
            text-lg
            transition
            "
          >
            Generate Plan
          </button>

        </div>
      </div>
    </div>
  );
}