import { contactInfo } from "@/lib/portfolio-data";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.18c-3.34.73-4.04-1.41-4.04-1.41-.55-1.38-1.33-1.74-1.33-1.74-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.08 1.83 2.82 1.3 3.5.99.11-.78.42-1.3.77-1.6-2.67-.31-5.47-1.35-5.47-5.97 0-1.32.46-2.4 1.23-3.25-.12-.31-.53-1.56.12-3.24 0 0 1-.33 3.3 1.24a11.33 11.33 0 0 1 6 0c2.29-1.57 3.29-1.24 3.29-1.24.65 1.68.24 2.93.12 3.24.77.85 1.23 1.93 1.23 3.25 0 4.63-2.8 5.65-5.48 5.96.43.37.82 1.1.82 2.23v3.31c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="currentColor"
        d="M4.98 3.5A2.48 2.48 0 1 0 5 8.46 2.48 2.48 0 0 0 4.98 3.5ZM3 9.5h4v11H3Zm7 0h3.83V11h.06c.53-.95 1.84-1.95 3.79-1.95 4.05 0 4.8 2.66 4.8 6.12v5.33h-4v-4.72c0-1.13-.02-2.58-1.57-2.58-1.57 0-1.82 1.23-1.82 2.5v4.8h-4Z"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-slate-950/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-slate-100 uppercase">
            Kashif Nadeem
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
            Senior Full Stack Developer building mobile and web systems where
            polished product experiences meet scalable backend architecture.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={contactInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="Open GitHub profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <GithubIcon />
          </a>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Open LinkedIn profile"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            <LinkedinIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
