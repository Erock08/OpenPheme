import { Github } from 'lucide-react'
import PhemeLogo from './PhemeLogo.jsx'
import LangPicker from './LangPicker.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import { useT } from '../i18n/LangProvider.jsx'
import { REPO_URL, REPO_LABEL } from '../config.js'

// Sticky-Header mit Logo, Nav-Items (News/Stocks/About), LangPicker und GitHub-Button.
// `route` markiert den aktiven Reiter optisch (blauer Unterstrich).
export default function Header({ onLogo, route, onNav }) {
  const t = useT()

  const navItems = [
    { id: 'home', label: t.nav.news },
    { id: 'stocks', label: t.nav.stocks },
    { id: 'about', label: t.nav.about },
  ]

  return (
    <header className="sticky top-0 z-20 bg-paper border-b-[1.5px] border-ink">
      <div className="mx-auto max-w-[1440px] flex items-center justify-between gap-6 px-7 py-[18px]">
        <button
          onClick={onLogo}
          className="flex items-center gap-2.5 bg-transparent border-0 p-0 cursor-pointer"
          aria-label="Zur Startseite"
        >
          <PhemeLogo size={38} />
          <span className="font-serif text-[22px] leading-none tracking-[-0.5px] text-ink">
            OpenPheme
          </span>
        </button>

        <nav className="flex items-center gap-5">
          {navItems.map((it) => {
            const active = route === it.id
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => onNav?.(it.id)}
                className={`hidden md:inline font-mono text-[13px] tracking-wide text-ink pb-0.5 bg-transparent border-0 cursor-pointer ${
                  active
                    ? 'border-b-2 border-blue font-semibold'
                    : 'border-b border-transparent hover:border-ink'
                }`}
              >
                {it.label}
              </button>
            )
          })}

          <LangPicker />
          <ThemeToggle />

          <a
            href={`${REPO_URL}/wiki`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline font-mono text-[13px] tracking-wide text-ink border-b border-transparent hover:border-ink pb-0.5"
          >
            {t.nav.docs}
          </a>
          <a
            href="https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline font-mono text-[13px] tracking-wide text-ink border-b border-transparent hover:border-ink pb-0.5"
          >
            {t.nav.api}
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 border-[1.5px] border-ink bg-ink text-paper no-underline font-mono text-[13px] font-medium tracking-wide"
          >
            <Github size={14} strokeWidth={2} />
            <span className="hidden sm:inline">github</span>
            <span className="hidden lg:inline opacity-50">{REPO_LABEL}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
