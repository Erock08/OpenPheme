import { useMemo, useState } from 'react'
import Sparkline from '../components/Sparkline.jsx'
import BigChart from '../components/BigChart.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import StockSearch from '../components/StockSearch.jsx'
import { useT } from '../i18n/LangProvider.jsx'
import { useGdelt } from '../hooks/useGdelt.js'
import { INDICES, WATCHLIST, RANGES, RANGE_CONFIG, pseudoWalk } from '../data/stocks.js'

// Persistiert eigene Ticker über Page-Reloads.
const CUSTOM_STORAGE_KEY = 'openpheme.customStocks'

function loadCustom() {
  try {
    const raw = localStorage.getItem(CUSTOM_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveCustom(list) {
  try {
    localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(list))
  } catch {
    // Quota voll oder privater Modus — kein Drama.
  }
}

// Aus einem freien Eingabestring einen plausiblen Ticker-Eintrag bauen.
function deriveCustomStock(raw) {
  const cleaned = raw.trim()
  if (!cleaned) return null
  const sym = cleaned.replace(/[^A-Za-z0-9]/g, '').slice(0, 6).toUpperCase() || 'CUSTOM'
  // Deterministischer Preis und Delta pro Symbol — sieht jedes Mal gleich aus.
  let h = 0
  for (let i = 0; i < cleaned.length; i++) h = (h * 31 + cleaned.charCodeAt(i)) | 0
  const base = 50 + Math.abs(h % 450)
  const delta = ((h >>> 0) % 1000) / 100 - 5 // -5.0 bis +5.0 %
  return {
    sym,
    name: cleaned.length > 30 ? cleaned.slice(0, 30) + '…' : cleaned,
    last: base + Math.abs((h >>> 0) % 100) / 100,
    delta,
    query: cleaned,
    custom: true,
  }
}

export default function StocksScreen() {
  const t = useT()
  const [range, setRange] = useState('1D')
  const [activeSym, setActiveSym] = useState('NVDA')
  const [searchInput, setSearchInput] = useState('')
  const [customStocks, setCustomStocks] = useState(loadCustom)

  // Gesamte Watchlist = Default + Custom; Custom kommt oben rein.
  const fullWatchlist = useMemo(() => [...customStocks, ...WATCHLIST], [customStocks])

  // Live-Filter: substring auf Symbol + Name.
  const filteredWatchlist = useMemo(() => {
    const q = searchInput.trim().toLowerCase()
    if (!q) return fullWatchlist
    return fullWatchlist.filter(
      (s) => s.sym.toLowerCase().includes(q) || s.name.toLowerCase().includes(q),
    )
  }, [fullWatchlist, searchInput])

  // Ist die aktuelle Eingabe ein Treffer in der Watchlist?
  const hasMatch = filteredWatchlist.length > 0

  // Aktive Aktie: bevorzugt aus gefilterter Liste, sonst aus Voll-Watchlist.
  const active = useMemo(() => {
    const fromFiltered = filteredWatchlist.find((s) => s.sym === activeSym)
    if (fromFiltered) return fromFiltered
    return fullWatchlist.find((s) => s.sym === activeSym) || fullWatchlist[0]
  }, [filteredWatchlist, fullWatchlist, activeSym])

  function handleAddCustom(rawValue) {
    const next = deriveCustomStock(rawValue)
    if (!next) return
    // Duplikate vermeiden (nach Symbol).
    if (fullWatchlist.some((s) => s.sym === next.sym)) {
      setActiveSym(next.sym)
      setSearchInput('')
      return
    }
    const updated = [next, ...customStocks].slice(0, 12)
    setCustomStocks(updated)
    saveCustom(updated)
    setActiveSym(next.sym)
    setSearchInput('')
  }

  function handleSubmit(value) {
    // Wenn die Eingabe genau ein Symbol trifft, dort hinspringen.
    const direct = fullWatchlist.find(
      (s) => s.sym.toLowerCase() === value.trim().toLowerCase(),
    )
    if (direct) {
      setActiveSym(direct.sym)
      setSearchInput('')
      return
    }
    // Sonst: gibt es überhaupt einen Filter-Treffer? Wenn ja, ersten nehmen.
    if (filteredWatchlist.length > 0) {
      setActiveSym(filteredWatchlist[0].sym)
      return
    }
    // Sonst: als Custom hinzufügen.
    handleAddCustom(value)
  }

  function removeCustom(sym) {
    const updated = customStocks.filter((s) => s.sym !== sym)
    setCustomStocks(updated)
    saveCustom(updated)
    if (activeSym === sym) setActiveSym(WATCHLIST[1].sym) // Fallback zurück auf NVDA
  }

  // Chart-Daten für die aktive Aktie.
  const cfg = RANGE_CONFIG[range]
  const chartData = useMemo(
    () => pseudoWalk(
      active.sym + range,
      cfg.n,
      Math.max(1, active.last + cfg.baseOffset),
      cfg.vol,
      active.delta > 0 ? 0.06 : -0.04,
    ),
    [active, range, cfg],
  )

  // GDELT-Marktnachrichten für die aktive Aktie (oder für die Sucheingabe,
  // wenn nichts Passendes in der Watchlist ist).
  const newsQuery = active?.query || WATCHLIST[1].query
  const { articles: marketNews, loading: newsLoading } = useGdelt({
    query: newsQuery,
    sort: 'DateDesc',
  })

  const now = new Date().toLocaleTimeString(t.locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })

  return (
    <div className="animate-pheme-fade">
      {/* HERO */}
      <section className="mx-auto max-w-[1440px] px-7 pt-11 pb-3">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[2px] uppercase text-muted mb-5 flex-wrap">
          <span className="inline-block w-[22px] h-2 bg-blue" />
          <span>{t.nav.stocks} · {t.asOf} {now}</span>
          <span className="inline-block w-2 h-2 bg-pos rounded-full" />
          <span>{t.poweredBy}</span>
        </div>

        <h1
          className="font-serif text-ink m-0 tracking-[-2px] leading-[0.9]"
          style={{ fontSize: 'clamp(48px, 7.4vw, 104px)' }}
        >
          {t.stocksLead.line1}<br />
          <em className="italic text-blue">{t.stocksLead.line2a}</em> {t.stocksLead.line2b}{t.stocksLead.dot}
        </h1>

        <p className="text-[17px] leading-[1.55] text-ink-2 max-w-[620px] mt-4 mb-6">
          {t.stocksIntro}
        </p>

        {/* Stock-Suchleiste — filtert Watchlist live + fügt Custom-Ticker hinzu */}
        <StockSearch
          value={searchInput}
          onChange={setSearchInput}
          onSubmit={handleSubmit}
          onAddCustom={handleAddCustom}
          hasMatch={hasMatch}
        />
      </section>

      {/* INDIZES */}
      <section className="mx-auto max-w-[1440px] px-7 mt-9">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[1.6px] uppercase text-muted mb-3.5">
          <span className="inline-block w-[18px] h-[1.5px] bg-ink" /> {t.indices}
        </div>

        <div className="border-[1.5px] border-ink bg-paper grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-ink/100">
          {INDICES.map((idx) => {
            const up = idx.delta >= 0
            return (
              <div key={idx.sym} className="p-4 flex flex-col gap-1.5 min-h-[96px]">
                <div className="flex items-baseline justify-between">
                  <div className="font-mono text-[12px] tracking-[0.8px] text-muted">{idx.sym}</div>
                  <div className={`font-mono text-[11px] tracking-[0.6px] font-semibold ${up ? 'text-pos' : 'text-neg'}`}>
                    {up ? '+' : ''}{idx.delta.toFixed(2)}%
                  </div>
                </div>
                <div className="font-serif text-[24px] leading-none tracking-[-0.3px]">
                  {idx.last.toLocaleString(t.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="flex items-center justify-between mt-0.5">
                  <div className="text-[12px] text-muted">{idx.name}</div>
                  <Sparkline
                    data={pseudoWalk(idx.sym, 28, 100, 1.3, up ? 0.1 : -0.08)}
                    width={90}
                    height={28}
                    positive={up}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CHART + WATCHLIST */}
      <section className="mx-auto max-w-[1440px] px-7 mt-9">
        <div className="border-[1.5px] border-ink bg-paper grid grid-cols-1 lg:grid-cols-[1fr_320px]">
          {/* Chart */}
          <div className="p-6 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-ink">
            <div className="flex items-baseline justify-between gap-4 flex-wrap">
              <div className="flex items-baseline gap-3.5">
                <div className="font-serif text-[36px] leading-none tracking-[-0.4px]">
                  {active.name}
                </div>
                <div className="font-mono text-[11px] tracking-[1.2px] px-2 py-0.5 bg-ink text-paper">
                  {active.sym}
                </div>
                {active.custom && (
                  <div className="font-mono text-[10px] tracking-[1px] px-1.5 py-0.5 bg-yellow text-ink border-[1.5px] border-ink">
                    eigene
                  </div>
                )}
              </div>
              <div className="flex items-baseline gap-3">
                <div className="font-mono text-[28px] font-medium">
                  ${active.last.toFixed(2)}
                </div>
                <div className={`font-mono text-[14px] font-semibold ${active.delta >= 0 ? 'text-pos' : 'text-neg'}`}>
                  {active.delta >= 0 ? '▲' : '▼'} {active.delta.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* Range-Buttons */}
            <div className="inline-flex border-[1.5px] border-ink mt-4 w-fit">
              {RANGES.map((r, i) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={`px-3.5 py-1.5 font-mono text-[12px] tracking-[0.8px] uppercase cursor-pointer ${
                    range === r ? 'bg-ink text-paper' : 'bg-transparent text-ink'
                  } ${i < RANGES.length - 1 ? 'border-r-[1.5px] border-ink' : ''}`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="mt-3">
              <BigChart data={chartData} positive={active.delta >= 0} />
            </div>

            {/* Statistik-Zeile */}
            <div className="mt-3 pt-3.5 border-t border-dashed border-[var(--line)] grid grid-cols-4 gap-2">
              {[
                { k: t.high, v: `$${(active.last * 1.018).toFixed(2)}` },
                { k: t.low, v: `$${(active.last * 0.987).toFixed(2)}` },
                { k: t.open, v: `$${(active.last * 0.995).toFixed(2)}` },
                { k: t.vol, v: `${(38.2 + (active.sym.charCodeAt(0) % 20)).toFixed(1)}M` },
              ].map((stat) => (
                <div key={stat.k}>
                  <div className="font-mono text-[10px] tracking-[1.4px] uppercase text-muted">
                    {stat.k}
                  </div>
                  <div className="font-mono text-[14px] text-ink mt-0.5">{stat.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Watchlist */}
          <div className="flex flex-col">
            <div className="font-mono text-[10px] tracking-[1.6px] uppercase text-muted px-4 pt-4 pb-2.5 border-b-[1.5px] border-ink flex items-center justify-between">
              <span>{t.watchlist}</span>
              {searchInput.trim() && (
                <span className="text-blue normal-case tracking-[0.6px]">
                  {filteredWatchlist.length} / {fullWatchlist.length}
                </span>
              )}
            </div>
            <div className="overflow-y-auto max-h-[600px]">
              {filteredWatchlist.length === 0 ? (
                <div className="p-5 font-mono text-[11px] text-muted-2 tracking-[0.6px] uppercase">
                  keine treffer · Enter zum hinzufügen
                </div>
              ) : (
                filteredWatchlist.map((s, i) => {
                  const up = s.delta >= 0
                  const isActive = s.sym === active.sym
                  return (
                    <div
                      key={s.sym}
                      className={`relative ${i < filteredWatchlist.length - 1 ? 'border-b border-dashed border-[var(--line)]' : ''}`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveSym(s.sym)}
                        className={`block w-full text-left p-3.5 cursor-pointer transition-colors ${
                          isActive ? 'bg-cream border-l-4 border-blue' : 'bg-transparent border-l-4 border-transparent'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <div>
                            <div className="font-mono text-[13px] font-semibold tracking-[0.4px] flex items-center gap-1.5">
                              {s.sym}
                              {s.custom && <span className="inline-block w-1.5 h-1.5 bg-yellow border border-ink" />}
                            </div>
                            <div className="text-[11px] text-muted">{s.name}</div>
                          </div>
                          <div className="text-right">
                            <div className="font-mono text-[13px]">${s.last.toFixed(2)}</div>
                            <div className={`font-mono text-[10px] font-semibold ${up ? 'text-pos' : 'text-neg'}`}>
                              {up ? '+' : ''}{s.delta.toFixed(2)}%
                            </div>
                          </div>
                        </div>
                        <div className="mt-2">
                          <Sparkline
                            data={pseudoWalk(s.sym, 24, 100, 1.5, up ? 0.1 : -0.1)}
                            width={260}
                            height={26}
                            positive={up}
                            strokeWidth={1.4}
                          />
                        </div>
                      </button>
                      {s.custom && (
                        <button
                          type="button"
                          onClick={() => removeCustom(s.sym)}
                          className="absolute top-2 right-2 bg-transparent border-0 p-1 cursor-pointer font-mono text-[11px] text-muted hover:text-neg"
                          aria-label={`${s.sym} entfernen`}
                          title="Aus eigener Liste entfernen"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </section>

      {/* MARKET NEWS — echte GDELT-Treffer für die aktive Aktie */}
      <section className="mx-auto max-w-[1440px] px-7 mt-11 pb-14">
        <div className="flex items-baseline justify-between mb-4.5 gap-5 flex-wrap">
          <h2 className="font-serif text-[44px] leading-none tracking-[-0.6px] m-0">
            {t.marketNews}
          </h2>
          <div className="font-mono text-[11px] tracking-[1.4px] uppercase text-muted">
            {active.name} · {t.sortBy} · {t.sortRecent}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {newsLoading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} tall={i % 3 === 0} />)
            : marketNews.slice(0, 6).map((a, i) => (
                <ArticleCard key={a.url || i} article={a} index={i} />
              ))}
        </div>
      </section>
    </div>
  )
}
