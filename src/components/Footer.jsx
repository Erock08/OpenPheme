import PhemeLogo from './PhemeLogo.jsx'

// Zentrale Repo-URL — wird hier und im Header verwendet.
// Lässt sich später auf das echte OpenPheme-Repository umbiegen.
const REPO = 'https://github.com/Erock08/openpheme'

// Fußzeile in ink-on-cream-Inverse — spiegelbildlich zum hellen Header.
// Jeder Link verweist auf ein konkretes Ziel: Repo-Unterseiten oder GDELT-Ressourcen.
const COLS = [
  {
    title: 'Projekt',
    links: [
      { label: 'Über', href: `${REPO}#readme` },
      { label: 'Roadmap', href: `${REPO}/blob/main/ROADMAP.md` },
      { label: 'Changelog', href: `${REPO}/releases` },
      { label: 'Mitwirkende', href: `${REPO}/graphs/contributors` },
    ],
  },
  {
    title: 'Daten',
    links: [
      { label: 'GDELT-API', href: 'https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/' },
      { label: 'Quellen', href: 'https://www.gdeltproject.org/data.html#documentation' },
      { label: 'Methodik', href: 'https://www.gdeltproject.org/about.html' },
      { label: 'Open Data', href: 'https://www.gdeltproject.org/data.html' },
    ],
  },
  {
    title: 'Offen',
    links: [
      { label: 'GitHub', href: REPO },
      { label: 'Lizenz (MIT)', href: `${REPO}/blob/main/LICENSE` },
      { label: 'Self-Hosting', href: `${REPO}#self-hosting` },
      { label: 'Status', href: `${REPO}/issues` },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t-[1.5px] border-ink bg-ink text-paper mt-[60px]">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-8 items-start p-[40px_28px_24px]">
        <div>
          <div className="flex items-center gap-3 mb-3.5">
            <PhemeLogo size={44} onDark />
            <span className="font-serif text-[22px] text-paper">OpenPheme</span>
          </div>
          <p className="text-[13px] leading-[1.55] text-paper/70 max-w-[320px] m-0">
            Ein Open-Source-Reader für das GDELT-Projekt. Keine Werbung, kein
            Tracking, keine Meinungsspalte.
          </p>
        </div>
        {COLS.map((c) => (
          <Col key={c.title} {...c} />
        ))}
      </div>
      <div className="border-t border-paper/20 px-7 py-4 flex justify-between items-center font-mono text-[11px] tracking-[0.6px] text-paper/60">
        <span>v0.1.0 · openpheme.org</span>
        <span>powered by GDELT 2.1 · MIT-lizenziert · {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

function Col({ title, links }) {
  return (
    <div>
      <div className="font-mono text-[11px] tracking-[1.6px] uppercase text-paper/50 mb-3.5">
        {title}
      </div>
      <ul className="list-none p-0 m-0 flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper no-underline text-[14px] hover:underline underline-offset-4"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
