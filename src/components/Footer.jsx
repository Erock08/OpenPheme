import PhemeLogo from './PhemeLogo.jsx'
import { useT } from '../i18n/LangProvider.jsx'
import { REPO_URL, APP_NAME } from '../config.js'

const REPO = REPO_URL

export default function Footer() {
  const t = useT()

  const COLS = [
    {
      title: t.footerProject,
      links: [
        { label: t.nav.about, href: `${REPO}#readme` },
        { label: 'Roadmap', href: `${REPO}/blob/main/ROADMAP.md` },
        { label: 'Changelog', href: `${REPO}/releases` },
        { label: 'Contributors', href: `${REPO}/graphs/contributors` },
      ],
    },
    {
      title: t.footerData,
      links: [
        { label: 'GDELT API', href: 'https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/' },
        { label: 'Sources', href: 'https://www.gdeltproject.org/data.html#documentation' },
        { label: 'Methodology', href: 'https://www.gdeltproject.org/about.html' },
        { label: 'Open Data', href: 'https://www.gdeltproject.org/data.html' },
      ],
    },
    {
      title: t.footerOpen,
      links: [
        { label: 'GitHub', href: REPO },
        { label: 'License (MIT)', href: `${REPO}/blob/main/LICENSE` },
        { label: 'Self-Hosting', href: `${REPO}#self-hosting` },
        { label: 'Status', href: `${REPO}/issues` },
      ],
    },
  ]

  return (
    <footer className="border-t-[1.5px] border-ink bg-panel text-panel-fg mt-[60px]">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-[1.6fr_1fr_1fr_1fr] gap-8 items-start p-[40px_28px_24px]">
        <div>
          <div className="flex items-center gap-3 mb-3.5">
            <PhemeLogo size={44} onDark />
            <span className="font-serif text-[22px] text-panel-fg">OpenPheme</span>
          </div>
          <p className="text-[13px] leading-[1.55] text-panel-fg/70 max-w-[320px] m-0">
            {t.footerTagline}
          </p>
        </div>
        {COLS.map((c) => (
          <Col key={c.title} {...c} />
        ))}
      </div>
      <div className="border-t border-panel-fg/20 px-7 py-4 flex justify-between items-center font-mono text-[11px] tracking-[0.6px] text-panel-fg/60">
        <span>v0.2.0 · {APP_NAME}</span>
        <span>powered by GDELT 2.1 · MIT · {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}

function Col({ title, links }) {
  return (
    <div>
      <div className="font-mono text-[11px] tracking-[1.6px] uppercase text-panel-fg/50 mb-3.5">
        {title}
      </div>
      <ul className="list-none p-0 m-0 flex flex-col gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-panel-fg no-underline text-[14px] hover:underline underline-offset-4"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
