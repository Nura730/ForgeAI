# 🛠️ ForgeAI

ForgeAI is an intelligent, agentic product builder designed to turn abstract software concepts into comprehensive, executable project specifications. It guides you from initial brainstorming to structured architecture blueprints, implementation roadmaps, and sprint-ready task lists.

---

## 🌟 Key Features

ForgeAI coordinates a multi-agent workflow to scaffold your project planning:

*   **💬 Discovery Agent**: An interactive, conversational partner that asks smart, clarifying questions about your concept, target users, and constraints.
*   **🏗️ Architecture Agent**: Recommends a modern, tailored technology stack (Frontend, Backend, Database) suited for your project scale.
*   **📅 Roadmap Agent**: Scaffolds a complete phase-by-phase project timeline, setting clear milestones and sprint objectives.
*   **✅ Task Agent**: Converts roadmap milestones into atomic, actionable dev-ready tasks and checklists.

---

## 💻 Tech Stack

ForgeAI’s frontend is built with high performance and fluid aesthetics in mind:

*   **Library**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite](https://vite.dev/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Project Structure

```text
forge-ai/
├── frontend/                  # React + Vite Client Application
│   ├── src/
│   │   ├── components/        # Reusable UI Components (Navbar, etc.)
│   │   ├── pages/             # Page views:
│   │   │   ├── LandingPage    # Marketing & Hero intro
│   │   │   ├── CreateProject  # Initial input prompt page
│   │   │   ├── DiscoveryPage  # AI chat discovery phase
│   │   │   ├── Architecture   # Core infrastructure breakdown
│   │   │   ├── RoadmapPage    # Milestone schedule visualizer
│   │   │   └── TaskPage       # Interactive dev-ready ticket backlog
│   │   ├── App.tsx            # Main router configuration
│   │   ├── index.css          # CSS import entrypoint
│   │   └── main.tsx           # React bootstrap script
│   ├── vite.config.ts         # Vite project configuration
│   └── package.json           # Frontend dependencies & scripts
├── .gitignore                 # Root git ignores
└── README.md                  # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to run the ForgeAI frontend locally.

### Prerequisites

Ensure you have **Node.js** (v18 or higher) and **npm** installed on your system.

### 1. Clone the repository
```bash
git clone https://github.com/Nura730/ForgeAI.git
cd forge-ai
```

### 2. Install Dependencies
Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

### 3. Run Development Server
Start Vite's development server locally:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to interact with the application.

### 4. Build for Production
To bundle and optimize the project for deployment:
```bash
npm run build
```
The production-ready assets will be generated in `frontend/dist/`.

---

## 🗺️ Roadmap & Next Steps
- [ ] Connect frontend states to an active LLM backend (FastAPI/Azure OpenAI).
- [ ] Integrate user authentication (Supabase Auth / Firebase).
- [ ] Add markdown export functionality for Architecture diagrams & Task lists.
- [ ] Allow collaborative real-time editing on tasks and roadmaps.

---

## 📄 License
This project is licensed under the MIT License.
