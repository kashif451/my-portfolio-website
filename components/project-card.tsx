import type { ProjectItem } from "@/lib/portfolio-data";

type ProjectCardProps = {
  project: ProjectItem;
};

function accentClass(accent: ProjectItem["accent"]) {
  switch (accent) {
    case "blue":
      return "from-blue-400/25 via-cyan-300/10 to-transparent";
    case "teal":
      return "from-teal-400/25 via-cyan-300/10 to-transparent";
    default:
      return "from-cyan-300/25 via-sky-300/10 to-transparent";
  }
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 p-7 shadow-[0_20px_80px_rgba(2,8,23,0.5)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40">
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accentClass(project.accent)} opacity-80`}
      />
      <div className="project-architecture pointer-events-none absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
        <div className="absolute inset-x-8 top-8 flex items-center justify-between">
          {project.architecture.map((label) => (
            <span
              key={label}
              className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[0.65rem] tracking-[0.18em] text-cyan-200 uppercase"
            >
              {label}
            </span>
          ))}
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 600 340"
          className="absolute inset-0 h-full w-full scale-[1.03] text-cyan-300/25"
        >
          <path
            d="M80 110H220L300 55L390 125H530M120 250H250L340 180H500"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="6 10"
          />
          <circle cx="80" cy="110" r="6" fill="currentColor" />
          <circle cx="220" cy="110" r="6" fill="currentColor" />
          <circle cx="300" cy="55" r="6" fill="currentColor" />
          <circle cx="390" cy="125" r="6" fill="currentColor" />
          <circle cx="530" cy="125" r="6" fill="currentColor" />
          <circle cx="120" cy="250" r="6" fill="currentColor" />
          <circle cx="250" cy="250" r="6" fill="currentColor" />
          <circle cx="340" cy="180" r="6" fill="currentColor" />
          <circle cx="500" cy="180" r="6" fill="currentColor" />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] text-cyan-300 uppercase">
              Featured Build
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
              {project.name}
            </h3>
          </div>
          <div className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs text-slate-300">
            Architecture-led
          </div>
        </div>

        <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300">
          {project.description}
        </p>
        <p className="mt-4 text-sm leading-7 text-slate-400">{project.outcome}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-cyan-300/20 bg-cyan-300/8 px-3 py-1 text-xs font-medium text-cyan-100"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-300/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <span className="text-cyan-300">{`</>`}</span>
            View on GitHub
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <span aria-hidden="true">{">_"}</span>
            Live Demo
          </a>
        </div> */}
      </div>
    </article>
  );
}
