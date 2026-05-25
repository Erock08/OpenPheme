import { useT } from '../i18n/LangProvider.jsx'

export default function ResultsCount({ count, query }) {
  const t = useT()
  return (
    <h2 className="font-serif text-[36px] sm:text-[48px] leading-none tracking-[-0.8px] text-ink m-0">
      {t.foundFor(count, query)}
    </h2>
  )
}
