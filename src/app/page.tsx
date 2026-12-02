/* eslint-disable @next/next/no-img-element -- static export */
import { education, experience, profile, projects, skills } from "@/content";
import { Label, ProjectCard } from "@/components";
import ScrollReveals from "@/ScrollReveals";
import SkillSphere from "@/SkillSphere";
import * as si from "simple-icons";

// Logos for the skills sphere (concepts like RBAC have no logo; they stay in the list).
const logos = [
  si.siReact, si.siNextdotjs, si.siTypescript, si.siTailwindcss,
  si.siOpenjdk, si.siSpringboot, si.siNodedotjs, si.siLaravel,
  si.siPostgresql, si.siMysql, si.siRedis, si.siRabbitmq,
  si.siDocker, si.siKubernetes, si.siGithubactions, si.siLinux,
  si.siPython, si.siPytorch, si.siFastapi, si.siGit,
].map(({ title, path, hex }) => ({ title, path, hex }));

export default function Home() {
  const work = projects.filter((p) => p.kind === "work");
  const [featured, ...rest] = projects.filter((p) => p.kind === "personal");

  return (
    <main className="portfolio-home">
      <ScrollReveals />
      <section className="profile-hero grid items-center gap-8 py-10 md:grid-cols-[1.4fr_0.8fr] md:gap-10 md:py-16">
        <div>
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-accent">Independent mind. {profile.role}.</p>
          <h1 className="hero-name" aria-label={profile.name}>Chin<br /><span className="gradient-text">Kong Ming.</span></h1>
          <p className="mb-4 mt-6 text-xl font-medium tracking-tight text-fg sm:text-2xl">Secure APIs. Reliable systems.</p>
          <p className="mb-8 max-w-lg text-base leading-relaxed text-muted">{profile.intro}</p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="rounded-md bg-gradient-to-r from-accent to-[#9b7bff] px-5 py-3 text-sm font-medium text-white hover:opacity-90">
              Explore my work <span aria-hidden className="ml-4">↗</span>
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-md border border-line-strong px-5 py-3 text-sm text-soft hover:bg-card">
              GitHub ↗
            </a>
          </div>
        </div>

        <figure className="hero-portrait">
          <div className="portrait-header">
            <span>{profile.role}</span>
            <span className="portrait-code" aria-hidden>&lt;/&gt;</span>
          </div>
          <div className="portrait-frame">
            <img src="/me.jpg" alt={profile.name} width="640" height="640" fetchPriority="high" className="aspect-square w-full object-cover" />
          </div>
          <figcaption className="portrait-caption">
            <span className="block text-base font-semibold tracking-tight text-fg">{profile.name}</span>
            <span className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-3.5 shrink-0"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
              {profile.location}
            </span>
          </figcaption>
        </figure>
      </section>

      <div className="studio-divider" aria-hidden="true"><span>API focused.</span><span className="studio-star">✳</span><span>Backend driven.</span><span className="studio-star">✳</span></div>

      {/* Work */}
      <section id="work" className="mb-24">
        <div className="reveal section-heading"><div><p className="section-eyebrow">01 / in production</p><h2>Professional work</h2></div><p className="max-w-xs text-sm leading-relaxed text-muted">Software for the people and processes behind a business.</p></div>
        <div className="grid gap-5">
          {work.map((p) => (
            <ProjectCard key={p.slug} project={p} big />
          ))}
        </div>
      </section>

      {/* Featured + personal projects */}
      <section id="projects" className="mb-24">
        <div className="reveal section-heading"><div><p className="section-eyebrow">02 / built with curiosity</p><h2>Personal projects</h2></div><p className="max-w-xs text-sm leading-relaxed text-muted">Ideas explored through real products, payments and search.</p></div>
        <div className="grid gap-5">
          <ProjectCard project={featured} big />
          <div className="personal-grid grid gap-5 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="career-section mb-24">
        <div>
        <Label id="experience">career</Label>
        <h2 className="reveal mb-2 text-3xl font-semibold">Experience</h2>
        <p id="about" className="mb-8 max-w-2xl text-sm leading-relaxed text-soft">{profile.about}</p>
        </div>
        <ol className="border-l border-line-strong">
          {experience.map((e) => (
            <li key={e.role + e.org} className="reveal relative mb-10 pl-6 last:mb-0">
              <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-accent" aria-hidden />
              <p className="mb-1 font-mono text-xs text-accent">{e.period}</p>
              <p className="mb-2 font-medium">
                {e.role}, <span className="text-soft">{e.org}</span>
              </p>
              <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
                {e.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="text-accent" aria-hidden>›</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

      </section>

      {/* Skills */}
      <section className="mb-24">
        <Label id="skills">tech stack</Label>
        <h2 className="reveal mb-2 text-3xl font-semibold">
          My <span className="gradient-text">skills</span>
        </h2>
        <p className="mb-8 text-sm text-muted">The tools I use to build, ship and run systems. Drag the sphere to spin it.</p>
        <div className="grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <SkillSphere logos={logos} />
        <dl className="min-w-0 border-t border-line">
          {skills.map((s) => (
            <div key={s.group} className="reveal grid gap-2 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#2fd3c0]">{s.group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {s.items.map((i) => (
                  <span key={i} className="rounded-md border border-line-strong bg-card px-2.5 py-1 text-xs text-soft">{i}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        </div>
      </section>

      <section className="mb-24">
        <h2 className="reveal mb-6 text-3xl font-semibold">Education</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {education.map((e) => (
            <div key={e.name} className="reveal flex gap-4 rounded-xl border border-line bg-raised p-5">
              <span className="text-2xl" aria-hidden>{e.icon}</span>
              <div>
                <p className="font-medium">{e.name}</p>
                <p className="text-sm text-muted">{e.org}</p>
                <p className="mt-1 font-mono text-xs text-accent">{e.period}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="contact-panel reveal relative overflow-hidden rounded-2xl border border-line-strong bg-card p-6 sm:p-8">
        <Label id="contact">contact</Label>
        <h2 className="contact-title mb-5 font-semibold">Have something<br /><span className="gradient-text">in mind?</span></h2>
        <p className="mb-6 text-sm text-muted">Open to backend developer roles. I reply in Khmer, English or 中文.</p>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="rounded-md bg-gradient-to-r from-accent to-[#9b7bff] px-5 py-3 text-sm font-medium text-white">
            {profile.email}
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="rounded-md border border-line-strong px-5 py-3 text-sm text-soft hover:bg-raised">
            GitHub ↗
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-line-strong px-5 py-3 text-sm text-soft hover:bg-raised">
              LinkedIn ↗
            </a>
          )}
        </div>
      </section>
    </main>
  );
}
