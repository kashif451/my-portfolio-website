import { ContactForm } from "@/components/contact-form";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { TechStackExplorer } from "@/components/tech-stack-explorer";
import {
  contactInfo,
  experience,
  projects,
  stats,
  techStack,
} from "@/lib/portfolio-data";

function HeroParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {[
        "left-[6%] top-[18%]",
        "left-[18%] top-[72%]",
        "left-[38%] top-[28%]",
        "left-[52%] top-[64%]",
        "left-[72%] top-[20%]",
        "left-[86%] top-[58%]",
      ].map((position, index) => (
        <span
          key={position}
          className={`particle-glow absolute h-2 w-2 rounded-full bg-cyan-300/70 ${position}`}
          style={{ animationDelay: `${index * 0.8}s` }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div
      id="top"
      className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(14,165,233,0.18),transparent_26%),linear-gradient(180deg,#020617_0%,#020817_45%,#020617_100%)] text-white"
    >
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden">
          <HeroParticles />
          <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(34,211,238,0.06),transparent_34%,rgba(14,165,233,0.05)_72%,transparent)]" />
          <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:py-28">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/8 px-4 py-2 text-xs font-medium tracking-[0.26em] text-cyan-200 uppercase">
                Senior Full Stack Developer
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
              </p>

              <h1 className="mt-8 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl xl:text-7xl">
                <span className="animated-headline block">Kashif Nadeem</span>
                <span className="mt-4 block text-balance text-2xl font-medium leading-tight text-slate-300 sm:text-3xl xl:text-4xl">
                  Mobile &amp; Web Architecture Specialist shaping scalable
                  products from interface to infrastructure.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Transforming complex business logic into scalable mobile and web
                solutions, with a passion for performance and clean code.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="/kashif-nadeem-resume.svg"
                  download
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-cyan-300/30 bg-cyan-300/14 px-6 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-300/30 bg-slate-950/70 text-cyan-300">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Zm0 0v5h5M12 12v5m0 0 3-3m-3 3-3-3"
                      />
                    </svg>
                  </span>
                  Download Resume
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/12 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-slate-950/80 text-cyan-300">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M4 6.75A1.75 1.75 0 0 1 5.75 5h12.5A1.75 1.75 0 0 1 20 6.75v10.5A1.75 1.75 0 0 1 18.25 19H5.75A1.75 1.75 0 0 1 4 17.25ZM7 9h10M7 12h5m-5 3h8"
                      />
                    </svg>
                  </span>
                  Explore Projects
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                  >
                    <p className="text-sm font-medium text-cyan-300">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="hero-panel relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/80 p-6 shadow-[0_24px_120px_rgba(2,8,23,0.45)] backdrop-blur-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.22),transparent_38%)]" />
                <div className="relative">
                  <div className="flex items-center gap-3 text-xs tracking-[0.26em] text-slate-400 uppercase">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Developer Snapshot
                  </div>
                  <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
                    <p className="font-mono text-sm text-cyan-300">
                      full_stack.mode = &quot;mobile + web architecture&quot;
                    </p>
                    <div className="mt-5 space-y-4 text-sm text-slate-300">
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                        <span>
                          React Native delivery with native integration when
                          product requirements go beyond generic cross-platform
                          patterns.
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                        <span>
                          Laravel and PHP backend design built for structured
                          business logic, admin workflows, and dependable APIs.
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="mt-1 h-2 w-2 rounded-full bg-cyan-300" />
                        <span>
                          Frontend systems shaped with React, Next.js, Redux,
                          Context API, and motion-aware UI thinking.
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">
                        Core Platforms
                      </p>
                      <p className="mt-3 text-lg font-semibold text-white">
                        React Native + Laravel
                      </p>
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                      <p className="text-xs tracking-[0.24em] text-slate-400 uppercase">
                        Product Bias
                      </p>
                      <p className="mt-3 text-lg font-semibold text-white">
                        Clean UX, Reliable APIs
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="Animated Tech Stack"
            title="A full-stack toolkit designed for the handoff between polished mobile apps and scalable backend systems."
            description="Instead of a flat list, the stack is organized as an interactive explorer. Each capability reflects how Kashif connects frontend state, mobile experiences, and backend architecture into a coherent product system."
          />
          <div className="mt-12">
            <TechStackExplorer items={techStack} />
          </div>
        </section>

        <section id="journey" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="Career Journey"
            title="1.5 years of shipping full-stack solutions across mobile, dashboards, and backend systems."
            description="The timeline centers on practical delivery: commerce flows, integrations, admin tools, data structures, and the academic base that shaped a disciplined engineering approach."
          />
          <div className="mt-12">
            <ExperienceTimeline items={experience} />
          </div>
        </section>

        <section id="projects" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected work that makes architecture visible, not hidden behind screenshots."
            description="Each project card pairs glassmorphism with a subtle architecture reveal, emphasizing that Kashif’s value sits in the system design behind the interface as much as the interface itself."
          />
          <div className="mt-12 grid gap-6 xl:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="Contact & Socials"
            title="Open to product work where mobile execution and backend architecture need to move together."
            description="Reach out for React Native builds, full-stack product implementation, architecture support, or performance-minded frontend and backend collaboration."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
            <ContactForm />

            <aside className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="rounded-[1.5rem] border border-cyan-300/15 bg-slate-950/70 p-6">
                <p className="text-xs font-medium tracking-[0.24em] text-cyan-300 uppercase">
                  Direct Contact
                </p>
                <div className="mt-6 space-y-5">
                  <div>
                    <p className="text-sm text-slate-400">Phone</p>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="mt-1 inline-block text-lg font-semibold text-white transition hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Email</p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="mt-1 inline-block text-lg font-semibold text-white transition hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                <p className="text-xs font-medium tracking-[0.24em] text-slate-400 uppercase">
                  Best Fit Work
                </p>
                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
                  <li className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                    <span>React Native apps with custom UI and native integrations.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                    <span>Laravel APIs and backend architecture for complex business flows.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                    <span>Full-stack product builds that demand performance and clean code.</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
