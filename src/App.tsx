import { useEffect, useState, type ReactNode } from 'react'
import MeshBackground from './MeshBackground'
import { about, certifications, education, experience, languages, profile, projects, publications, skills } from './data/cv'

const nav = [
  ['About', '#about'],
  ['Projects', '#projects'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
] as const

function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved) return saved === 'dark'
    } catch {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {}
  }, [dark])
  return [dark, () => setDark((d) => !d)] as const
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-slate-200 py-16 dark:border-slate-800">
      <div className="grid gap-8 md:grid-cols-[180px_1fr]">
        <h2 className="font-mono text-sm uppercase tracking-widest text-accent dark:text-accent-bright">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  )
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-slate-300 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400">
      {children}
    </span>
  )
}

const linkCls =
  'underline decoration-slate-300 underline-offset-4 transition hover:text-accent hover:decoration-accent dark:decoration-slate-600 dark:hover:text-accent-bright'

export default function App() {
  const [dark, toggle] = useTheme()

  return (
    <>
      <header className="no-print sticky top-0 z-20 border-b border-slate-200/70 bg-stone-50/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="font-semibold tracking-tight">
            Waqas Hussain
          </a>
          <nav className="flex items-center gap-1 text-sm sm:gap-4">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="hidden px-1 text-slate-600 hover:text-accent sm:inline dark:text-slate-400 dark:hover:text-accent-bright">
                {label}
              </a>
            ))}
            <button
              onClick={toggle}
              aria-label="Toggle dark mode"
              className="rounded-md border border-slate-300 px-2 py-1 font-mono text-xs dark:border-slate-700"
            >
              {dark ? 'light' : 'dark'}
            </button>
          </nav>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Hero */}
        <div className="relative -mx-4 overflow-hidden px-4 pb-20 pt-20 sm:-mx-6 sm:px-6 sm:pt-28">
          <MeshBackground />
          <div className="relative flex flex-col-reverse gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-mono text-sm text-accent dark:text-accent-bright">
              {profile.location} · {profile.affiliation}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
            <p className="mt-2 text-xl font-medium text-slate-600 sm:text-2xl dark:text-slate-300">{profile.role}</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profile.subtitle}</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.tagline}</p>
            <div className="no-print mt-8 flex flex-wrap gap-3 text-sm">
              <a href={`mailto:${profile.links.email}`} className="rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-accent dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-accent-bright">
                Get in touch
              </a>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-md border border-slate-300 px-4 py-2 hover:border-accent dark:border-slate-700">
                GitHub
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-slate-300 px-4 py-2 hover:border-accent dark:border-slate-700">
                LinkedIn
              </a>
              <button onClick={() => window.print()} className="rounded-md border border-slate-300 px-4 py-2 hover:border-accent dark:border-slate-700">
                Download PDF
              </button>
            </div>
          </div>
          <img
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            width={400}
            height={400}
            className="h-36 w-36 shrink-0 rounded-2xl object-cover shadow-lg ring-1 ring-slate-900/10 sm:h-44 sm:w-44 md:h-56 md:w-56 dark:ring-white/10"
          />
          </div>
        </div>

        <Section id="about" title="About">
          <div className="space-y-4 text-lg leading-relaxed">
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="mr-1 text-sm text-slate-500">Open to:</span>
            {profile.openTo.map((o) => (
              <Tag key={o}>{o}</Tag>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="space-y-10">
            {projects.map((p) => (
              <article key={p.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
                  {p.role && <span className="font-mono text-xs text-slate-500">{p.role}</span>}
                </div>
                <p className="mt-2 leading-relaxed">{p.summary}</p>
                <ul className="mt-3 space-y-1.5 text-slate-600 dark:text-slate-400">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent dark:bg-accent-bright" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {p.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                  <span className="ml-auto flex gap-4 text-sm">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={linkCls}>
                        {l.label} ↗
                      </a>
                    ))}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="space-y-12">
            {experience.map((emp) => (
              <div key={emp.org}>
                <h3 className="text-xl font-semibold tracking-tight">{emp.org}</h3>
                <div className="mt-4 space-y-6 border-l-2 border-slate-200 pl-5 dark:border-slate-800">
                  {emp.roles.map((r) => (
                    <div key={r.title + r.period} className="relative">
                      <span className="absolute -left-[27px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-stone-50 dark:border-accent-bright dark:bg-slate-950" />
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <p className="font-semibold">{r.title}</p>
                        <span className="font-mono text-xs text-slate-500">{r.period}</span>
                      </div>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{r.location}</p>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600 marker:text-accent dark:text-slate-400">
                        {r.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <div className="space-y-4">
            {education.map((e) => (
              <div key={e.degree} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <div>
                  <p className="font-semibold">{e.degree}</p>
                  <p className="text-slate-500 dark:text-slate-400">{e.school}</p>
                </div>
                <span className="font-mono text-xs text-slate-500">{e.period}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section id="publications" title="Publications">
          <ul className="space-y-3">
            {publications.map((p) => (
              <li key={p} className="leading-relaxed">{p}</li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-8 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group}>
                <h3 className="font-semibold">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold">Certifications</h3>
              <ul className="mt-3 space-y-1.5 text-slate-600 dark:text-slate-400">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">Languages</h3>
              <ul className="mt-3 space-y-1.5">
                {languages.map((l) => (
                  <li key={l.name} className="flex justify-between gap-4 text-slate-600 dark:text-slate-400">
                    <span>{l.name}</span>
                    <span className="font-mono text-xs text-slate-500">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Working on geomodeling, meshing or scientific Python? Let’s talk.
          </p>
          <ul className="mt-6 space-y-2">
            <li>
              <a href={`mailto:${profile.links.email}`} className={linkCls}>{profile.links.email}</a>
            </li>
            <li>
              <a href={profile.links.github} target="_blank" rel="noreferrer" className={linkCls}>github.com/waqashussain117</a>
            </li>
            <li>
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className={linkCls}>LinkedIn</a>
            </li>
            <li>
              <a href={profile.links.orcid} target="_blank" rel="noreferrer" className={linkCls}>ORCID 0009-0006-6424-5009</a>
            </li>
          </ul>
        </Section>
      </main>

      <footer className="mx-auto max-w-5xl border-t border-slate-200 px-4 py-8 font-mono text-xs text-slate-500 sm:px-6 dark:border-slate-800">
        © {new Date().getFullYear()} {profile.name} · Built with React & Tailwind
      </footer>
    </>
  )
}
