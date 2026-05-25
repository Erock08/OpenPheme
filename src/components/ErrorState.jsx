import { RotateCw } from 'lucide-react'

// Fehlerzustand: zentrierte Meldung + Retry-Button im Bauhaus-Stil.
export default function ErrorState({ onRetry, message }) {
  return (
    <div className="mx-auto max-w-[680px] px-7 py-20 text-center">
      <div className="font-mono text-[11px] tracking-[2px] uppercase text-red mb-4">
        Fehler / verbindung fehlgeschlagen
      </div>
      <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.95] tracking-[-1.2px] text-ink m-0">
        Etwas ist <em className="italic text-blue">schiefgegangen</em>.
      </h2>
      <p className="mt-5 text-[16px] leading-[1.55] text-ink-2 max-w-[520px] mx-auto">
        {message || 'Die Anfrage an die GDELT-API konnte nicht beantwortet werden. Prüfe deine Internetverbindung und versuche es erneut.'}
      </p>
      <button
        onClick={onRetry}
        className="mt-7 inline-flex items-center gap-2.5 px-5 py-3 bg-ink text-paper font-mono text-[13px] font-medium tracking-[1.2px] uppercase border-[1.5px] border-ink shadow-bauhaus cursor-pointer hover:-translate-y-px transition-transform"
      >
        <RotateCw size={14} />
        erneut versuchen
      </button>
    </div>
  )
}
