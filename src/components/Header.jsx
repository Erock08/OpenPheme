import { Github } from 'lucide-react'
import PhemeLogo from './PhemeLogo.jsx'

// Repo-URL — zentral, damit Footer und Header dasselbe Ziel teilen.
const REPO = 'https://github.com/Erock08/openpheme'

// Sticky-Header mit Logo links und GitHub-Button rechts.
// onLogo navigiert zurück zur Startseite, sobald eine Suche aktiv ist.
export default function Header({ onLogo }) {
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

        <nav className="flex items-center gap-7">
          <a
            href={`${REPO}#readme`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline font-mono text-[13px] tracking-wide text-ink border-b border-transparent hover:border-ink pb-0.5"
          >
            über
          </a>
          <a
            href={`${REPO}/wiki`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline font-mono text-[13px] tracking-wide text-ink border-b border-transparent hover:border-ink pb-0.5"
          >
            docs
          </a>
          <a
            href="https://blog.gdeltproject.org/gdelt-doc-2-0-api-debuts/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline font-mono text-[13px] tracking-wide text-ink border-b border-transparent hover:border-ink pb-0.5"
          >
            api
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 border-[1.5px] border-ink bg-ink text-paper no-underline font-mono text-[13px] font-medium tracking-wide"
          >
            <Github size={14} strokeWidth={2} />
            <span>github</span>
            <span className="opacity-50">/Erock08</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
