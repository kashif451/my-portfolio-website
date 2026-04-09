"use client";

import { useState } from "react";
import type { TechItem } from "@/lib/portfolio-data";

type TechStackExplorerProps = {
  items: TechItem[];
};

export function TechStackExplorer({ items }: TechStackExplorerProps) {
  const [active, setActive] = useState(items[0]?.name ?? "");
  const activeItem = items.find((item) => item.name === active) ?? items[0];

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => {
          const isActive = item.name === activeItem.name;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(item.name)}
              className={`group relative overflow-hidden rounded-[1.75rem] border p-5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
                isActive
                  ? "border-cyan-300/60 bg-cyan-300/12 shadow-[0_0_40px_rgba(34,211,238,0.12)]"
                  : "border-white/10 bg-white/5 hover:border-cyan-300/30 hover:bg-white/8"
              }`}
              aria-pressed={isActive}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-90`}
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/10 bg-slate-950/80 px-3 py-1 text-[0.65rem] tracking-[0.2em] text-slate-300 uppercase">
                    {item.category}
                  </span>
                  <span className="text-xl text-cyan-300">{`{ }`}</span>
                </div>

                <h3 className="mt-8 text-xl font-semibold tracking-tight text-white">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {item.summary}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <aside className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-900/90 p-7 shadow-[0_20px_80px_rgba(2,8,23,0.45)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_38%)]" />
        <div className="relative">
          <p className="text-xs font-medium tracking-[0.26em] text-cyan-300 uppercase">
            Active Expertise
          </p>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
            {activeItem.name}
          </h3>
          <p className="mt-5 text-sm leading-7 text-slate-300">
            {activeItem.proficiency}
          </p>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-medium tracking-[0.24em] text-slate-400 uppercase">
              Why It Matters
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Kashif operates at the junction where interface quality, state
              management, API design, and operational backend thinking need to
              support each other without friction.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
