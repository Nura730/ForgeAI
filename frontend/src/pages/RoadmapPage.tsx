import Navbar from "../components/Navbar";

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          Product Roadmap
        </h1>

        <div className="space-y-6">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Phase 1 — Discovery
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Phase 2 — Architecture
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Phase 3 — Development
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            Phase 4 — Launch
          </div>

        </div>

      </div>
    </div>
  );
}