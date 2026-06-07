import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const features = [
  {
    title: "Discovery Agent",
    desc: "Understands your idea and asks smart questions."
  },
  {
    title: "Architecture Agent",
    desc: "Generates system architecture automatically."
  },
  {
    title: "Roadmap Agent",
    desc: "Creates milestones and sprint plans."
  },
  {
    title: "Task Agent",
    desc: "Breaks work into actionable tasks."
  }
];

export default function LandingPage() {
  return (
    <div className="bg-[#0B0F19] text-white min-h-screen">

      <Navbar />

      {/* HERO */}

      <section className="max-w-7xl mx-auto px-6 py-32 text-center">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Turn Ideas Into
          <span className="block text-blue-500">
            Executable Software Projects
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .2 }}
          className="max-w-3xl mx-auto text-xl text-gray-400 mt-8"
        >
          ForgeAI transforms project ideas into architectures,
          roadmaps, and actionable development plans.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
          className="mt-10"
        >
          <Link
            to="/create"
            className="bg-blue-600 px-8 py-4 rounded-xl text-lg hover:bg-blue-700 transition"
          >
            Generate My Project
          </Link>
        </motion.div>
      </section>

      {/* FEATURES */}

      <section
        id="features"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <h2 className="text-4xl font-bold text-center mb-12">
          Core Agents
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((feature) => (
            <motion.div
              whileHover={{
                y: -8,
                scale: 1.03
              }}
              key={feature.title}
              className="bg-white/5 border border-white/10 p-6 rounded-2xl"
            >
              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-400">
                {feature.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* WORKFLOW */}

      <section
        id="workflow"
        className="max-w-6xl mx-auto px-6 py-20"
      >
        <h2 className="text-4xl font-bold text-center mb-16">
          How It Works
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {[
            "Enter Idea",
            "Answer Questions",
            "Generate Architecture",
            "Get Roadmap & Tasks"
          ].map((step, index) => (
            <div
              key={step}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-blue-500">
                {index + 1}
              </div>

              <h3 className="mt-4 text-lg font-medium">
                {step}
              </h3>
            </div>
          ))}

        </div>
      </section>

      {/* CTA */}

      <section className="max-w-5xl mx-auto px-6 py-24">

        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center">

          <h2 className="text-4xl font-bold">
            Ready to build smarter?
          </h2>

          <p className="mt-4 text-gray-200">
            Start transforming your software ideas today.
          </p>

          <Link
            to="/create"
            className="inline-block mt-8 bg-white text-black px-8 py-4 rounded-xl font-semibold"
          >
            Start Building
          </Link>

        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-white/10 py-8 text-center text-gray-500">
        © 2026 ForgeAI. All rights reserved.
      </footer>

    </div>
  );
}