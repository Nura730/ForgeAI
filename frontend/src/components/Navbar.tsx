import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="border-b border-white/10 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          ForgeAI
        </Link>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
        </div>

        <Link
          to="/create"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white transition"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}