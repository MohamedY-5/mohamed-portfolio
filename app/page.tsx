
"use client";
import Reveal from "../components/Reveal";

import { useState } from "react";
const projects = [
  {
    number: "01",
    name: "FarmRaise",
    category: "AgTech · Full-Stack Development",
    description:
      "A digital platform connecting agricultural cooperatives with funding opportunities and buyers.",
    tags: ["Next.js", "Supabase", "Tailwind CSS"],
  },
  {
    number: "02",
    name: "Invoice Tracker",
    category: "SaaS · Web Application",
    description:
      "An invoice management platform designed to help freelancers manage clients, payments and earnings.",
    tags: ["React", "TypeScript", "Supabase"],
  },
  
{
  number: "03",
  name: "HelloTaxi",
  category: "FOOD DELIVERY · UI/UX DESIGN",
  description:
    "A food delivery platform concept focused on improving coordination between customers, dispatchers and delivery riders while reducing unnecessary communication.",
  tags: ["Figma", "UI/UX", "Prototyping"],
},
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main>
      
      <nav className="container relative flex items-center justify-between py-7">
        <a href="#" className="display-font text-2xl font-bold">
          MYB<span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden items-center gap-9 text-sm text-[var(--muted)] md:flex">
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

        <a
          href="#contact"
          className="hidden border border-[var(--accent)] px-5 py-2.5 text-sm text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-black md:block"
        >
          Let's talk ↗
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-[var(--accent)] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        {menuOpen && (
          <div className="absolute left-0 right-0 top-full z-50 border border-white/10 bg-[#141417] p-6 shadow-xl md:hidden">
            {[
              ["Work", "#work"],
              ["About", "#about"],
              ["Skills", "#skills"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/10 py-4 text-sm text-[var(--muted)] transition hover:text-[var(--accent)]"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>

     <Reveal>
  <section className="container grid min-h-[78vh] items-center gap-12 py-20 md:grid-cols-[1.3fr_0.7fr]">
        <div>
          <p className="eyebrow mb-7">
            SOFTWARE ENGINEERING · CREATIVE DEVELOPMENT
          </p>

          <h1 className="display-font max-w-3xl text-5xl leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Engineering ideas into{" "}
            <span className="text-[var(--accent)] italic">
              digital experiences.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[var(--muted)]">
            I'm Mohamed Y. Bangura, a software engineering and multimedia
            student passionate about building useful digital products,
            exploring technology and turning ideas into reality.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="bg-[var(--accent)] px-7 py-4 text-sm font-semibold text-black transition hover:opacity-80"
            >
              Explore my work ↗
            </a>

            <a
              href="#contact"
              className="border border-white/20 px-7 py-4 text-sm transition hover:border-[var(--accent)]"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-16 flex items-center gap-3 text-xs text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            OPEN TO LEARNING, COLLABORATION & OPPORTUNITIES
          </div>
        </div>

        <div className="relative hidden aspect-square items-center justify-center md:flex">
          <div className="absolute inset-8 rounded-full border border-white/10" />
          <div className="absolute inset-16 rounded-full border border-[var(--accent)]/20" />
          <div className="absolute h-48 w-48 rounded-full bg-[var(--accent)]/10 blur-3xl" />
          <div className="relative text-center">
            <span className="display-font text-8xl text-[var(--accent)]">
              M.
            </span>
            <p className="mt-3 text-xs tracking-[0.3em] text-[var(--muted)]">
              BUILD · CREATE · INNOVATE
            </p>
          </div>
        </div>
      </section>
</Reveal>

      <section id="work" className="section-padding border-t border-white/10">
        <div className="container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="eyebrow mb-4">SELECTED PROJECTS</p>
              <h2 className="display-font text-4xl sm:text-5xl">
                Things I've built<span className="text-[var(--accent)]">.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-[var(--muted)]">
              A selection of projects exploring software, design and digital products.
            </p>
          </div>

          
          <div className="grid gap-7 md:grid-cols-2">
            {projects.map((project, index) => (
  <Reveal key={project.number} delay={index * 0.15}>
              <article
                key={project.number}
                className="group overflow-hidden border border-white/10 bg-[var(--surface)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/50"
              >
                <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#1C1C20]">
                  <div className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(198,166,107,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(198,166,107,.2) 1px, transparent 1px)",
                      backgroundSize: "35px 35px",
                    }}
                  />
                  <div className="relative text-center transition duration-500 group-hover:scale-105">
                    <p className="display-font text-6xl text-[var(--accent)]">
                      {project.name === "FarmRaise"
                        ? "FR."
                        : project.name === "Invoice Tracker"
                        ? "IT."
                        : "HT."}
                    </p>
                    <p className="mt-3 text-xs tracking-[0.3em] text-[var(--muted)]">
                      {project.category.toUpperCase()}
                    </p>
                  </div>
                  <span className="absolute right-6 top-6 text-xs text-[var(--muted)]">
                    {project.number} / 03
                  </span>
                </div>

                <div className="p-7">
                  <p className="mb-3 text-xs text-[var(--accent)]">
                    {project.category}
                  </p>
                  <h3 className="display-font text-3xl">{project.name}</h3>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/10 px-3 py-1.5 text-xs text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={`/projects/${project.name === "Invoice Tracker" ? "invoice-tracker" : project.name.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-sm text-[var(--accent)] transition group-hover:gap-4"
                  >
                    View project <span>↗</span>
                  </a>
                </div>
               </article>
  </Reveal>
))}
          </div>

        </div>
      </section>


      <section id="about" className="section-padding border-t border-white/10">
        <div className="container grid gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-5">A LITTLE ABOUT ME</p>
            <h2 className="display-font text-4xl leading-tight sm:text-5xl">
              Curious by nature.
              <span className="text-[var(--accent)] italic">
                {" "}Driven by creation.
              </span>
            </h2>
          </div>

          <div className="text-sm leading-8 text-[var(--muted)]">
            <p>
              I'm Mohamed Y. Bangura, a software engineering and multimedia
              student interested in the intersection of technology, creativity
              and problem-solving.
            </p>
            <p className="mt-5">
              I enjoy developing web applications, designing digital
              experiences and exploring how technology can solve real-world
              problems.
            </p>
            <p className="mt-5">
              My current learning journey includes strengthening my programming
              foundations and exploring cloud engineering and DevOps.
            </p>
          </div>
        </div>
      </section>

      <section id="skills" className="section-padding border-t border-white/10">
        <div className="container">
          <p className="eyebrow mb-5">WHAT I WORK WITH</p>
          <h2 className="display-font mb-12 text-4xl sm:text-5xl">
            Skills & technologies.
          </h2>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Development",
                skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
              },
              {
                title: "Backend & Data",
                skills: ["Supabase", "PostgreSQL", "API Integration"],
              },
              {
                title: "Design",
                skills: ["Figma", "UI/UX Design", "Wireframing", "Prototyping"],
              },
              {
                title: "Currently Learning",
                skills: ["Python", "Linux", "Cloud Computing", "DevOps"],
              },
            ].map((group) => (
              <div key={group.title} className="border-t border-[var(--accent)]/50 pt-5">
                <h3 className="mb-6 text-lg">{group.title}</h3>
                <ul className="space-y-4">
                  {group.skills.map((skill) => (
                    <li key={skill} className="text-sm text-[var(--muted)]">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section-padding border-t border-white/10">
        <div className="container">
          <p className="eyebrow mb-5">HAVE A PROJECT IN MIND?</p>
          <h2 className="display-font max-w-3xl text-5xl leading-tight sm:text-7xl">
            Let's create something
            <span className="text-[var(--accent)] italic"> meaningful.</span>
          </h2>
          <p className="mt-7 max-w-lg text-sm leading-7 text-[var(--muted)]">
            I'm open to conversations about projects, collaboration,
            internships and opportunities to learn.
          </p>
          <a
            href="mailto:your-email@example.com"
            className="mt-9 inline-block bg-[var(--accent)] px-7 py-4 text-sm font-semibold text-black transition hover:opacity-80"
          >
            Send me an email ↗
          </a>
        </div>
      </section>
      
      <section className="border-t border-white/10 py-12">
        <div className="container flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="eyebrow mb-3">FIND ME ONLINE</p>
            <h3 className="display-font text-2xl">
              Let's connect<span className="text-[var(--accent)]">.</span>
            </h3>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-[var(--muted)]">
            <a
              href="https://github.com/MohamedY-5"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[var(--accent)]"
            >
              GitHub ↗
            </a>

            <a
              href="#"
              className="transition hover:text-[var(--accent)]"
            >
              LinkedIn ↗
            </a>

            <a
              href="#"
              className="transition hover:text-[var(--accent)]"
            >
              Download CV ↓
            </a>
          </div>
        </div>
      </section>


      <footer className="border-t border-white/10 py-8">
        <div className="container flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <p>© 2026 Mohamed Y. Bangura. All rights reserved.</p>
          <a href="#" className="hover:text-white">Back to top ↑</a>
        </div>
      </footer>

    </main>

  
  );

  
}

