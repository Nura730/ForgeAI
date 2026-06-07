import Navbar from "../components/Navbar";

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          Architecture Dashboard
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Frontend
            <ul className="mt-4 space-y-2 text-gray-400">
              <li>React</li>
              <li>Tailwind</li>
              <li>Framer Motion</li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Backend
            <ul className="mt-4 space-y-2 text-gray-400">
              <li>FastAPI</li>
              <li>Azure OpenAI</li>
            </ul>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Database
            <ul className="mt-4 space-y-2 text-gray-400">
              <li>Supabase</li>
            </ul>
          </div>

        </div>

      </div>
    </div>
  );
}