import { useMemo } from 'react'
import SearchBar from '../components/SearchBar.jsx'
import TopicChips from '../components/TopicChips.jsx'
import Ticker from '../components/Ticker.jsx'
import Manifesto from '../components/Manifesto.jsx'
import { useT, useLang } from '../i18n/LangProvider.jsx'

function todayLabel(locale) {
  return new Date().toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  })
}

export default function HomeScreen({ input, setInput, submit, pickTopic, searchRef }) {
  const t = useT()
  const { lang } = useLang()
  const today = useMemo(() => todayLabel(t.locale), [t.locale])

  return (
    <div className="animate-pheme-fade">
      <section className="mx-auto max-w-[1100px] px-7 pt-14 pb-6">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[2px] uppercase text-muted mb-6 flex-wrap">
          <span className="inline-block w-[22px] h-2 bg-blue" />
          <span>{t.edition} · {today}</span>
          <span className="inline-block w-2 h-2 bg-red rounded-full" />
          <span>{t.poweredBy}</span>
        </div>

        <h1
          className="font-serif text-ink m-0 tracking-[-2px] leading-[0.9]"
          style={{ fontSize: 'clamp(56px, 9vw, 132px)' }}
          lang={lang}
        >
          {t.hero.line1}<br />
          <span className="text-blue">{t.hero.line2a}</span>{' '}
          <em className="italic text-ink">{t.hero.line2b}</em>{t.hero.dot}
        </h1>

        <p className="text-[18px] leading-[1.55] text-ink-2 max-w-[560px] mt-6 mb-9">
          <span className="text-ink font-medium">{t.tagline}</span>{' '}
          {t.intro}
        </p>

        <SearchBar
          ref={searchRef}
          value={input}
          onChange={setInput}
          onSubmit={submit}
          hero
        />

        <div className="mt-7">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[1.6px] uppercase text-muted mb-3.5">
            <span className="inline-block w-[18px] h-[1.5px] bg-ink" /> {t.suggested}
          </div>
          <TopicChips onPick={pickTopic} />
        </div>
      </section>

      <Ticker />
      <Manifesto id="about" />
    </div>
  )
}
