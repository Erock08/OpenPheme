import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ShortcutsHint from './components/ShortcutsHint.jsx'
import SkeletonCard from './components/SkeletonCard.jsx'
import HomeScreen from './screens/HomeScreen.jsx'
import ResultsScreen from './screens/ResultsScreen.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import { LangProvider, useT } from './i18n/LangProvider.jsx'
import { ThemeProvider } from './theme/ThemeProvider.jsx'
import { useHashRoute, searchPath, topicPath } from './router/useHashRoute.js'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts.js'
import { useIdlePrefetchTopics } from './hooks/useIdlePrefetch.js'
import { TOPIC_QUERIES } from './data/topics.js'

// StocksScreen wird code-gesplittet — wird erst geladen, wenn man wirklich
// in den Aktien-Tab wechselt. Spart ~30 % Initial-Bundle.
const StocksScreen = lazy(() => import('./screens/StocksScreen.jsx'))

/**
 * Vordefinierte Themen-Detailseiten — werden via #/topic/<id> erreicht.
 * Query-Map liegt in src/data/topics.js (auch von TopicChips konsumiert).
 * Der Kicker („politik · global") wird zur Render-Zeit aus der aktiven
 * Übersetzung gebaut — siehe Bugfix vom 2026-05-26.
 */
function topicPreset(topicId, t) {
  const query = TOPIC_QUERIES[topicId]
  if (!query) return null
  const label = t.topics[topicId] || topicId
  return {
    query,
    kicker: `${label.toLowerCase()} · ${t.global}`,
    title: label,
  }
}

function AppInner() {
  const t = useT()
  const { route, navigate } = useHashRoute()
  const searchRef = useRef(null)

  // Eingabefeld vs. abgesendete Query — der Hash treibt die submitted query.
  const [input, setInput] = useState('')
  const [filters, setFilters] = useState({
    sort: 'DateDesc',
    sourceLang: '',
    sourceCountry: '',
    sourcePreset: '',
    customDomains: [],
  })

  // Beim Routen-Wechsel die Eingabe synchron halten.
  // `t` ist als Dep dabei, damit Sprachwechsel auf einer Topic-Seite
  // den (übersetzten) Query-Text korrekt aktualisiert.
  useEffect(() => {
    if (route.name === 'search') {
      setInput(route.query || '')
    } else if (route.name === 'topic') {
      const preset = topicPreset(route.topic, t)
      if (preset) setInput(preset.query)
    } else if (route.name === 'home') {
      setInput('')
    }
    window.scrollTo({ top: 0 })
  }, [route.name, route.query, route.topic, t])

  /* --- Navigation-Helfer --- */
  const submit = useCallback(
    (value) => {
      const cleaned = (value ?? input).trim()
      if (!cleaned) return
      setInput(cleaned)
      navigate(searchPath(cleaned))
    },
    [input, navigate],
  )

  const pickTopic = useCallback((topicId) => navigate(topicPath(topicId)), [navigate])
  const goHome = useCallback(() => navigate('/'), [navigate])
  const goStocks = useCallback(() => navigate('/stocks'), [navigate])

  const updateFilters = useCallback((patch) => {
    setFilters((prev) => ({ ...prev, ...patch }))
  }, [])

  /* --- Header-Nav --- */
  const onNav = useCallback(
    (id) => {
      if (id === 'home') return goHome()
      if (id === 'stocks') return goStocks()
      if (id === 'about') {
        navigate('/about')
        // Sanftes Scrollen zur Manifesto-Sektion auf der Startseite.
        setTimeout(() => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
      }
    },
    [goHome, goStocks, navigate],
  )

  /* --- Tastatur-Shortcuts --- */
  const shortcutHandlers = useMemo(
    () => ({
      onFocusSearch: () => searchRef.current?.focus(),
      onEscape: () => {
        searchRef.current?.blur()
        if (input) setInput('')
      },
      onGoHome: goHome,
      onGoStocks: goStocks,
    }),
    [goHome, goStocks, input],
  )
  useKeyboardShortcuts(shortcutHandlers)

  // Im Hintergrund alle Topic-Queries vorab laden, sobald der Browser
  // idle ist — Topic-Klicks werden dadurch instant.
  useIdlePrefetchTopics()

  /* --- Render-Auswahl --- */
  const headerRoute =
    route.name === 'stocks' ? 'stocks' :
    route.name === 'about' ? 'about' : 'home'

  // Effektive Query und optionaler Topic-Hero.
  let activeQuery = ''
  let topicHero = null
  if (route.name === 'search') {
    activeQuery = route.query || ''
  } else if (route.name === 'topic') {
    const preset = topicPreset(route.topic, t)
    if (preset) {
      activeQuery = preset.query
      topicHero = { title: preset.title, kicker: preset.kicker }
    }
  }

  return (
    <div>
      <Header onLogo={goHome} route={headerRoute} onNav={onNav} />

      {route.name === 'stocks' ? (
        <Suspense fallback={<StocksFallback />}>
          <StocksScreen />
        </Suspense>
      ) : activeQuery ? (
        <ResultsScreen
          query={activeQuery}
          input={input}
          setInput={setInput}
          submit={submit}
          filters={filters}
          updateFilters={updateFilters}
          onClear={goHome}
          searchRef={searchRef}
          topicHero={topicHero}
        />
      ) : (
        <HomeScreen
          input={input}
          setInput={setInput}
          submit={submit}
          pickTopic={pickTopic}
          searchRef={searchRef}
        />
      )}

      <Footer />
      <ShortcutsHint />
    </div>
  )
}

// Schlankes Skeleton während der Stocks-Code geladen wird (Code-Splitting).
function StocksFallback() {
  return (
    <div className="mx-auto max-w-[1440px] px-7 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} tall />)}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LangProvider>
          <AppInner />
        </LangProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}
