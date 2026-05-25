import { RotateCw } from 'lucide-react'
import { useT } from '../i18n/LangProvider.jsx'

export default function ErrorState({ onRetry, message }) {
  const t = useT()
  return (
    <div className="mx-auto max-w-[680px] px-7 py-20 text-center">
      <div className="font-mono text-[11px] tracking-[2px] uppercase text-red mb-4">
        {t.errorTagline}
      </div>
      <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.95] tracking-[-1.2px] text-ink m-0">
        {t.errorTitle} <em className="italic text-blue">{t.errorTitleEm}</em>.
      </h2>
      <p className="mt-5 text-[16px] leading-[1.55] text-ink-2 max-w-[520px] mx-auto">
        {message || t.errorBody}
      </p>
      <button
        onClick={onRetry}
        className="mt-7 inline-flex items-center gap-2.5 px-5 py-3 bg-ink text-paper font-mono text-[13px] font-medium tracking-[1.2px] uppercase border-[1.5px] border-ink shadow-bauhaus cursor-pointer hover:-translate-y-px transition-transform"
      >
        <RotateCw size={14} />
        {t.errorRetry}
      </button>
    </div>
  )
}
