import SearchBar from '../components/SearchBar.jsx'
import FilterBar from '../components/FilterBar.jsx'
import ResultsCount from '../components/ResultsCount.jsx'
import ArticleCard from '../components/ArticleCard.jsx'
import SkeletonCard from '../components/SkeletonCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ErrorState from '../components/ErrorState.jsx'
import TimelineChart from '../components/TimelineChart.jsx'
import ToneBadge from '../components/ToneBadge.jsx'
import { useT } from '../i18n/LangProvider.jsx'
import { useGdelt, useTimeline, useToneSummary } from '../hooks/useGdelt.js'
import { resolveDomains } from '../components/SourceFilter.jsx'

const GRID = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'

export default function ResultsScreen({
  query,
  input,
  setInput,
  submit,
  filters,
  updateFilters,
  onClear,
  searchRef,
  topicHero, // optional: { title, kicker } für Themen-Detailseiten
}) {
  const t = useT()
  const domains = resolveDomains(filters.sourcePreset, filters.customDomains)

  const { articles, loading, error, retry } = useGdelt({
    query,
    sort: filters.sort,
    sourceLang: filters.sourceLang || undefined,
    sourceCountry: filters.sourceCountry || undefined,
    domains,
  })
  const { data: timeline } = useTimeline({
    query,
    sourceLang: filters.sourceLang || undefined,
    sourceCountry: filters.sourceCountry || undefined,
    domains,
    enabled: !loading && !error && articles.length > 0,
  })
  const { summary: tone } = useToneSummary({
    query,
    sourceLang: filters.sourceLang || undefined,
    sourceCountry: filters.sourceCountry || undefined,
    domains,
    enabled: !loading && !error && articles.length > 0,
  })

  return (
    <div className="animate-pheme-fade">
      <section className="mx-auto max-w-[1440px] px-7 pt-7 pb-4">
        <div className="flex items-center gap-2.5 font-mono text-[11px] tracking-[1.6px] uppercase text-muted mb-3.5">
          <button
            onClick={onClear}
            className="text-ink bg-transparent p-0 border-0 border-b border-ink pb-px cursor-pointer font-mono text-[11px] tracking-[1.6px] uppercase"
          >
            {t.backHome}
          </button>
          <span className="text-muted-2">·</span>
          <span>{topicHero?.kicker || `${t.results} · ${t.query} „${query}"`}</span>
        </div>

        {topicHero?.title && (
          <h1 className="font-serif text-[44px] sm:text-[68px] leading-[0.95] tracking-[-1.2px] text-ink m-0 mb-4">
            {topicHero.title}
          </h1>
        )}

        <SearchBar
          ref={searchRef}
          value={input}
          onChange={setInput}
          onSubmit={submit}
          hero={false}
          autoFocus={false}
        />
      </section>

      <FilterBar
        sort={filters.sort}
        sourceLang={filters.sourceLang}
        sourceCountry={filters.sourceCountry}
        sourcePreset={filters.sourcePreset}
        customDomains={filters.customDomains}
        onChange={updateFilters}
        total={articles.length}
        loading={loading}
      />

      <section className="mx-auto max-w-[1440px] px-7 pt-8 pb-10">
        {error ? (
          <ErrorState onRetry={retry} message={error.message} />
        ) : loading ? (
          <div className={GRID}>
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} tall={i % 3 === 0} />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <EmptyState
            query={query}
            onTry={(s) => { setInput(s); submit(s) }}
          />
        ) : (
          <>
            {/* Timeline + Tone-Badge: Meta-Visualisierung über den Treffern */}
            {(timeline.length > 0 || tone) && (
              <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-5 mb-7">
                <div>{timeline.length > 0 && <TimelineChart data={timeline} />}</div>
                <div className="flex items-start lg:items-center">
                  {tone && <ToneBadge summary={tone} />}
                </div>
              </div>
            )}

            <div className="flex items-baseline justify-between gap-5 flex-wrap mb-7">
              <ResultsCount count={articles.length} query={query} />
              <div className="font-mono text-[11px] tracking-[1.4px] uppercase text-muted">
                {t.sortBy} ·{' '}
                {filters.sort === 'Relevance' ? t.sortRelevance : t.sortRecent}
              </div>
            </div>

            <div className={GRID}>
              {articles.map((a, i) => (
                <ArticleCard key={a.url || i} article={a} index={i} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
