import type { ExperienceItem } from "@/lib/portfolio-data";

type ExperienceTimelineProps = {
  items: ExperienceItem[];
};

function TimelineIcon({ icon }: { icon: ExperienceItem["icon"] }) {
  if (icon === "backend") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="M4 5.75A2.75 2.75 0 0 1 6.75 3h10.5A2.75 2.75 0 0 1 20 5.75v3.5A2.75 2.75 0 0 1 17.25 12H6.75A2.75 2.75 0 0 1 4 9.25Zm0 9A2.75 2.75 0 0 1 6.75 12h10.5A2.75 2.75 0 0 1 20 14.75v3.5A2.75 2.75 0 0 1 17.25 21H6.75A2.75 2.75 0 0 1 4 18.25Z"
        />
      </svg>
    );
  }

  if (icon === "education") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path
          fill="currentColor"
          d="m12 3 9 4.5-9 4.5-9-4.5Zm-6 7.24 6 3 6-3V15a2 2 0 0 1-.83 1.62l-4.17 3a2 2 0 0 1-2 0l-4.17-3A2 2 0 0 1 6 15Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 2h10a2 2 0 0 1 2 2v16.25a1.75 1.75 0 0 1-2.81 1.4L13 19.26l-3.19 2.4A1.75 1.75 0 0 1 7 20.25Zm-2 5.5A3.5 3.5 0 0 1 8.5 4h7A3.5 3.5 0 0 1 19 7.5v2.25A3.25 3.25 0 0 1 15.75 13h-7A3.75 3.75 0 0 1 5 9.25Z"
      />
    </svg>
  );
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-5 top-4 bottom-4 hidden w-px bg-gradient-to-b from-cyan-300/70 via-cyan-300/30 to-transparent md:block" />

      <div className="space-y-8">
        {items.map((item) => (
          <article
            key={`${item.company}-${item.role}`}
            className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_35%)]" />
            <div className="relative grid gap-5 md:grid-cols-[3.5rem_1fr] md:gap-6">
              <div className="flex md:justify-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
                  <TimelineIcon icon={item.icon} />
                </div>
              </div>

              <div>
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-[0.24em] text-cyan-300 uppercase">
                      {item.company}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {item.role}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-400">{item.period}</p>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-400">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-2 w-2 rounded-full bg-cyan-300"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
