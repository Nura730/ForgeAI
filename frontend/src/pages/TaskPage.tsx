import Navbar from "../components/Navbar";

const taskData = {
  Frontend: [
    "Setup React Project",
    "Configure Tailwind CSS",
    "Build Landing Page",
    "Create Discovery Chat UI",
    "Build Architecture Dashboard",
  ],

  Backend: [
    "Setup FastAPI",
    "Create API Endpoints",
    "Integrate Azure OpenAI",
    "Implement Project Generation",
  ],

  Database: [
    "Setup Supabase",
    "Create Projects Table",
    "Store Generated Plans",
  ],
};

export default function TasksPage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold mb-4">
          Task Dashboard
        </h1>

        <div className="mb-10">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>100%</span>
          </div>

          <div className="w-full bg-white/10 h-2 rounded-full">
            <div className="bg-green-500 h-2 rounded-full w-full"></div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(taskData).map(([column, tasks]) => (
            <div
              key={column}
              className="bg-white/5 border border-white/10 rounded-2xl p-5"
            >
              <h2 className="text-xl font-semibold mb-5">
                {column}
              </h2>

              <div className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task}
                    className="bg-white/5 rounded-lg p-3 flex gap-3"
                  >
                    <input
                      type="checkbox"
                      className="mt-1"
                    />

                    <span>{task}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div
            className="
              inline-flex
              items-center
              gap-3
              bg-green-500/10
              border
              border-green-500/20
              px-8
              py-5
              rounded-2xl
            "
          >
            <span className="text-2xl">🎉</span>

            <div>
              <div className="font-bold text-lg">
                Project Plan Generated
              </div>

              <div className="text-gray-400">
                ForgeAI successfully created your architecture,
                roadmap, and development tasks.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}