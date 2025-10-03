import React, { useMemo, useState } from "react";

const DATA = {
  name: "Adam Faisal M Yaghmour",
  age: 17,
  tagline: "Student • Aspiring Chemical Engineer",
  location: "Jeddah, Saudi Arabia",
  email: "adamfaisalyaghmour@gmail.com",
  phone: "",
  links: {
    github: "",
    linkedin: "",
    portfolio: ""
  },
  major: "Intended Major: Chemical Engineering",
  summary:
    "17-year-old student in Jeddah aspiring to study Chemical Engineering. I learn by building—shipped a Unity 2D platformer inspired by Saudi heritage and love collaborating in teams. Selected for Tomooh Aramco, MiSK Job Shadowing, and Vanderbilt Summer Academy; hungry for challenges and mentorship.",
  skills: [
    "C#",
    "Unity",
    "Game Development",
    "Time Management",
    "Leadership",
  ],
  education: [
    {
      school: "ZSIS",
      program: "American Curriculum / Fast Track",
      years: "2010 – 2025",
      gpa: "4.0",
      highlights: [
        "Certificate of Excellence – 4 years in a row"
      ]
    }
  ],
  projects: [
    {
      title: "Straw Sculpted",
      description:
        "A 2D platformer created from scratch with friends—built on Saudi heritage with a fun narrative.",
      tech: ["C#", "Unity"],
      links: {
        demo: "",
        code: ""
      },
      impact: [
        "Playable APK build available.",
        "Story and visuals celebrate local culture."
      ]
    }
  ],
  extracurriculars: [
    {
      org: "Tomooh Aramco",
      role: "Participant",
      years: "2023",
      bullets: ["5-week program"]
    },
    {
      org: "MiSK Job Shadowing",
      role: "Participant",
      years: "2024",
      bullets: ["2-week program"]
    },
    {
      org: "Vanderbilt Summer Academy",
      role: "Participant",
      years: "2024",
      bullets: ["2-week program"]
    }
  ],
};

export default function ResumeSite() {
  const [dark, setDark] = useState(true);
  const accent = useMemo(
    () =>
      [
        "from-indigo-500 to-blue-500",
        "from-emerald-500 to-teal-500",
        "from-fuchsia-500 to-pink-500",
        "from-amber-500 to-orange-500",
      ][Math.floor(Math.random() * 4)],
    []
  );

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Header dark={dark} setDark={setDark} />
        <main className="mx-auto max-w-5xl px-4 pb-20">
          <Hero accent={accent} />
          <About />
          <SectionDivider />
          <Education />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Extracurriculars />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

function Header({ dark, setDark }) {
  return (
    <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-neutral-900/60">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <a href="#top" className="font-semibold tracking-tight">
          {DATA.name}
        </a>
        <nav className="hidden gap-6 text-sm md:flex">
          {[
            ["About", "about"],
            ["Education", "education"],
            ["Projects", "projects"],
            ["Extracurriculars", "extracurriculars"],
            ["Skills", "skills"],
            ["Contact", "contact"],
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} className="opacity-80 hover:opacity-100">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="rounded-xl border px-3 py-1.5 text-sm hover:shadow-sm dark:border-neutral-700"
          >
            Print / PDF
          </button>
          <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle theme"
            className="rounded-xl border px-3 py-1.5 text-sm hover:shadow-sm dark:border-neutral-700"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ accent }) {
  return (
    <section id="top" className="pt-10">
      <div className="relative overflow-hidden rounded-3xl border bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className={`pointer-events-none absolute inset-0 bg-gradient-to-r ${accent} opacity-10`} />
        <div className="relative grid gap-6 md:grid-cols-[1fr,auto] md:items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {DATA.name}
            </h1>
            <p className="mt-2 text-lg opacity-90">
              {DATA.tagline} • {DATA.location}
            </p>
            <p className="mt-4 max-w-2xl opacity-90">{DATA.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {DATA.links.github && (
                <a
                  className="rounded-full border px-4 py-2 text-sm hover:shadow-sm dark:border-neutral-700"
                  href={DATA.links.github}
                  target="_blank"
                >
                  GitHub
                </a>
              )}
              {DATA.links.linkedin && (
                <a
                  className="rounded-full border px-4 py-2 text-sm hover:shadow-sm dark:border-neutral-700"
                  href={DATA.links.linkedin}
                  target="_blank"
                >
                  LinkedIn
                </a>
              )}
              {DATA.links.portfolio && (
                <a
                  className="rounded-full border px-4 py-2 text-sm hover:shadow-sm dark:border-neutral-700"
                  href={DATA.links.portfolio}
                  target="_blank"
                >
                  Portfolio
                </a>
              )}
            </div>
          </div>
          <BadgeCard />
        </div>
      </div>
    </section>
  );
}

function BadgeCard() {
  return (
    <div className="mx-auto w-full max-w-xs rounded-2xl border bg-white p-5 text-sm shadow-sm dark:border-neutral-800 dark:bg-neutral-900 md:mx-0">
      <div className="flex items-baseline justify-between">
        <span className="font-medium">Age</span>
        <span className="tabular-nums opacity-90">{DATA.age}</span>
      </div>
      <div className="mt-2 flex items-baseline justify-between">
        <span className="font-medium">Intended Major</span>
        <span className="opacity-90">{DATA.major.replace("Intended Major: ", "")}</span>
      </div>
      <div className="mt-2 flex items-baseline justify-between">
        <span className="font-medium">Email</span>
        <a className="opacity-90 hover:underline" href={`mailto:${DATA.email}`}>
          {DATA.email}
        </a>
      </div>
    </div>
  );
}

function SectionHeading({ id, children }) {
  return (
    <h2
      id={id}
      className="scroll-mt-20 text-2xl font-semibold tracking-tight"
    >
      {children}
    </h2>
  );
}

function SectionDivider() {
  return <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-neutral-300 to-transparent dark:via-neutral-800" />;
}

function About() {
  return (
    <section id="about" className="mt-10">
      <SectionHeading id="about">About</SectionHeading>
      <p className="mt-3 max-w-3xl leading-relaxed opacity-90">
        {DATA.summary}
      </p>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="mt-6">
      <SectionHeading id="education">Education</SectionHeading>
      <ul className="mt-4 space-y-4">
        {DATA.education.map((ed, i) => (
          <li
            key={i}
            className="rounded-2xl border bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-lg font-medium">{ed.school}</div>
              <div className="text-sm tabular-nums opacity-70">{ed.years}</div>
            </div>
            <div className="mt-1 opacity-90">{ed.program}</div>
            {ed.gpa && (
              <div className="mt-1 text-sm opacity-80">GPA: {ed.gpa}</div>
            )}
            {ed.highlights?.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm opacity-90">
                {ed.highlights.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mt-6">
      <SectionHeading id="projects">Projects</SectionHeading>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {DATA.projects.map((p, i) => (
          <article
            key={i}
            className="group relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
          >
            <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
            <p className="mt-1 text-sm opacity-90">{p.description}</p>
            {p.tech?.length > 0 && (
              <p className="mt-2 text-xs opacity-70">Tech: {p.tech.join(", ")}</p>
            )}
            {p.impact?.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm opacity-90">
                {p.impact.map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
            )}
            {(p.links?.demo || p.links?.code) && (
              <div className="mt-4 flex flex-wrap gap-2 text-sm">
                {p.links.demo && (
                  <a
                    className="rounded-full border px-3 py-1.5 hover:shadow-sm dark:border-neutral-700"
                    href={p.links.demo}
                    target="_blank"
                  >
                    Live Demo
                  </a>
                )}
                {p.links.code && (
                  <a
                    className="rounded-full border px-3 py-1.5 hover:shadow-sm dark:border-neutral-700"
                    href={p.links.code}
                    target="_blank"
                  >
                    Source Code
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Extracurriculars() {
  return (
    <section id="extracurriculars" className="mt-6">
      <SectionHeading id="extracurriculars">Extracurriculars</SectionHeading>
      <ul className="mt-4 space-y-4">
        {DATA.extracurriculars.map((ex, i) => (
          <li
            key={i}
            className="rounded-2xl border bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-lg font-medium">
                {ex.org} <span className="opacity-80">— {ex.role}</span>
              </div>
              <div className="text-sm tabular-nums opacity-70">{ex.years}</div>
            </div>
            {ex.bullets?.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm opacity-90">
                {ex.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mt-6">
      <SectionHeading id="skills">Skills</SectionHeading>
      <div className="mt-4 flex flex-wrap gap-2">
        {DATA.skills.map((s, i) => (
          <span
            key={i}
            className="rounded-full border px-3 py-1.5 text-sm dark:border-neutral-700"
          >
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mt-6">
      <SectionHeading id="contact">Contact</SectionHeading>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
        <a
          className="rounded-xl border px-3 py-1.5 hover:shadow-sm dark:border-neutral-700"
          href={`mailto:${DATA.email}`}
        >
          Email Me
        </a>
        {DATA.links.github && (
          <a
            className="rounded-xl border px-3 py-1.5 hover:shadow-sm dark:border-neutral-700"
            href={DATA.links.github}
            target="_blank"
          >
            GitHub
          </a>
        )}
        {DATA.links.linkedin && (
          <a
            className="rounded-xl border px-3 py-1.5 hover:shadow-sm dark:border-neutral-700"
            href={DATA.links.linkedin}
            target="_blank"
          >
            LinkedIn
          </a>
        )}
        {DATA.links.portfolio && (
          <a
            className="rounded-xl border px-3 py-1.5 hover:shadow-sm dark:border-neutral-700"
            href={DATA.links.portfolio}
            target="_blank"
          >
            Portfolio
          </a>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-16 border-t py-8 text-center text-sm opacity-70 dark:border-neutral-900">
      <p>
        © {new Date().getFullYear()} {DATA.name}. Built with React & Tailwind. Print-friendly.
      </p>
    </footer>
  );
}
