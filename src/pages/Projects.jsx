import { Plus, Calendar, Users as UsersIcon, MoreVertical } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "SaaS Dashboard Redesign",
    description:
      "Complete UI/UX overhaul with modern design system and component library",
    status: "In Progress",
    progress: 68,
    dueDate: "Apr 15, 2026",
    team: 4,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "Brand Identity System",
    description:
      "Comprehensive brand guidelines including logo, colors, typography, and assets",
    status: "Completed",
    progress: 100,
    dueDate: "Mar 28, 2026",
    team: 3,
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "E-Commerce Platform",
    description:
      "Full-stack shopping experience with payment integration and admin dashboard",
    status: "In Progress",
    progress: 45,
    dueDate: "May 20, 2026",
    team: 6,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    id: 4,
    title: "Mobile App Development",
    description:
      "Cross-platform mobile application for iOS and Android with React Native",
    status: "Planning",
    progress: 12,
    dueDate: "Jun 30, 2026",
    team: 5,
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "Marketing Website",
    description:
      "High-converting landing pages with SEO optimization and analytics integration",
    status: "In Progress",
    progress: 82,
    dueDate: "Apr 5, 2026",
    team: 3,
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
  },
  {
    id: 6,
    title: "Content Management System",
    description:
      "Custom CMS with headless architecture and API-first design approach",
    status: "Completed",
    progress: 100,
    dueDate: "Mar 10, 2026",
    team: 4,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
  },
];

const statusConfig = {
  "In Progress": {
    bg: "bg-indigo-500/10",
    text: "text-indigo-400",
    dot: "bg-indigo-400",
  },
  Completed: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    dot: "bg-emerald-400",
  },
  Planning: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    dot: "bg-amber-400",
  },
};

function Projects() {
  return (
    <div className="mx-auto flex max-w-[1080px] flex-col gap-4 mt-3">
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Projects</h1>
            <p className="text-gray-400 text-base">
              Manage and track all your creative work in one place
            </p>
          </div>
          <button className="flex items-center justify-center gap-2 px-6 py-3 bg-[#6366F1] hover:bg-[#5558E3] rounded-lg transition-all duration-200 font-medium shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-105">
            <Plus className="size-5" />
            <span>New Project</span>
          </button>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {projects.map((project) => {
            const statusStyle =
              statusConfig[project.status] ?? statusConfig["Planning"];
            return (
              <div
                key={project.id}
                className="bg-[#1F2937] rounded-xl overflow-hidden border border-gray-700/50 hover:border-gray-600 transition-all duration-200 cursor-pointer group hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden bg-gray-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937] via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur-md ${statusStyle.bg} ${statusStyle.text} border border-white/10`}
                    >
                      <span
                        className={`size-1.5 rounded-full ${statusStyle.dot} animate-pulse`}
                      />
                      {project.status}
                    </span>
                    <button className="p-2 rounded-lg bg-black/30 hover:bg-black/50 backdrop-blur-md transition-colors border border-white/10">
                      <MoreVertical className="size-4 text-white" />
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-indigo-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400 font-medium">
                        Progress
                      </span>
                      <span className="text-gray-300 font-semibold">
                        {project.progress}%
                      </span>
                    </div>
                    <div className="h-2 bg-[#0F172A] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#6366F1] to-[#7C3AED] rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Meta info */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-700/50">
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <Calendar className="size-3.5" />
                      <span className="text-xs">{project.dueDate}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <UsersIcon className="size-3.5" />
                      <span className="text-xs">{project.team} members</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Projects;
