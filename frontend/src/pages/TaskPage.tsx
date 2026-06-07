import Navbar from "../components/Navbar";

export default function TasksPage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <h1 className="text-4xl font-bold mb-10">
          Task Dashboard
        </h1>

        <div className="grid md:grid-cols-4 gap-6">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h3 className="font-bold mb-4">
              Backlog
            </h3>

            <div className="bg-white/10 p-3 rounded-lg">
              Setup React Project
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h3 className="font-bold mb-4">
              Todo
            </h3>

            <div className="bg-white/10 p-3 rounded-lg">
              Build Landing Page
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h3 className="font-bold mb-4">
              In Progress
            </h3>

            <div className="bg-white/10 p-3 rounded-lg">
              Discovery Flow
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h3 className="font-bold mb-4">
              Done
            </h3>

            <div className="bg-white/10 p-3 rounded-lg">
              Project Planning
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}