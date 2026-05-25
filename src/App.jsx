import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ShortcutsHint from './components/ShortcutsHint.jsx'
import HomeScreen from './screens/HomeScreen.jsx'
import ResultsScreen from './screens/ResultsScreen.jsx'
import StocksScreen from './screens/StocksScreen.jsx'
import { LangProvider, useT } from './i18n/LangProvider.jsx'
import { useHashRoute, searchPath, topicPath } from './router/useHashRoute.js'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts.js'

/**
 * Vordefinierte Themen-Detailseiten — werden via #/topic/<id> erreicht.
 * Jedes Topic kommt mit eigener Query, Hero-Headline und Default-Filtern.
 */
function topicPreset(topicId, t) {
  const TOPIC_QUERIES = {
    politics:   { q: 'politics OR election OR parliament', kicker: 'politik · global' },
    technology: { q: 'technology OR AI OR semiconductor',  kicker: 'technologie · global' },
    climate:    { q: 'climate OR emissions OR renewable',  kicker: 'klima · global' },
    economy:    { q: 'economy OR inflation OR markets',    kicker: 'wirtschaft · global' },
    health:     { q: 'health OR pandemic OR vaccine',      kicker: 'gesundheit · global' },
    science:    { q: 'science OR research OR discovery',   kicker: 'wissenschaft · global' },
    culture:    { q: 'culture OR film OR literature',      kicker: 'kultur · global' },
    conflict:   { q: 'conflict OR war OR ceasefire',       kicker: 'konflikt · global' },
  }
  const preset = TOPIC_QUERIES[topicId]
  if (!preset) return null
  return {
    query: preset.q,
    kicker: preset.kicker,
    title: t.topics[topicId] || topicId,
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
  }, [route.name, route.query, route.topic])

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
        <StocksScreen />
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

export default function App() {
  return (
    <LangProvider>
      <AppInner />
    </LangProvider>
  )
}
