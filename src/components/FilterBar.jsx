import { Filter, Globe, Calendar } from 'lucide-react'
import { useT } from '../i18n/LangProvider.jsx'
import SourceFilter from './SourceFilter.jsx'

// GDELT-Sprachwerte
function langOptions(t) {
  return [
    { label: t.allLanguages, value: '' },
    { label: 'Deutsch', value: 'german' },
    { label: 'English', value: 'english' },
    { label: 'Français', value: 'french' },
    { label: 'Español', value: 'spanish' },
    { label: 'Italiano', value: 'italian' },
    { label: 'Português', value: 'portuguese' },
    { label: '日本語', value: 'japanese' },
  ]
}

function countryOptions(t) {
  return [
    { label: t.allCountries, value: '' },
    { label: 'Deutschland', value: 'GM' },
    { label: 'USA', value: 'US' },
    { label: 'UK', value: 'UK' },
    { label: 'France', value: 'FR' },
    { label: 'España', value: 'SP' },
    { label: 'Japan', value: 'JA' },
    { label: 'Brasil', value: 'BR' },
    { label: 'India', value: 'IN' },
    { label: 'Canada', value: 'CA' },
    { label: 'Australia', value: 'AS' },
  ]
}

export default function FilterBar({
  sourceLang,
  sourceCountry,
  sort,
  sourcePreset,
  customDomains,
  onChange,
  total,
  loading,
}) {
  const t = useT()
  return (
    <div className="border-y-[1.5px] border-ink bg-paper">
      <div className="mx-auto max-w-[1440px] flex flex-wrap items-center gap-4 px-7 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[1.2px] uppercase text-muted">
          <Filter size={14} /> {t.filtersLabel}
        </div>

        <FilterSelect
          icon={<Globe size={14} />}
          value={sourceLang || ''}
          options={langOptions(t)}
          onChange={(v) => onChange({ sourceLang: v })}
        />
        <FilterSelect
          icon={<Globe size={14} />}
          value={sourceCountry || ''}
          options={countryOptions(t)}
          onChange={(v) => onChange({ sourceCountry: v })}
        />

        <SortToggle value={sort} onChange={(v) => onChange({ sort: v })} />

        <div className="flex-1" />

        <div className="hidden md:block font-mono text-[11px] tracking-[0.6px] uppercase text-muted">
          {loading ? t.loading : `${total} ${total === 1 ? 'treffer' : 'treffer'}`}
        </div>
      </div>

      {/* Zweite Zeile: Quellenfilter */}
      <div className="mx-auto max-w-[1440px] px-7 pb-3.5">
        <SourceFilter
          preset={sourcePreset}
          customDomains={customDomains || []}
          onChange={onChange}
        />
      </div>
    </div>
  )
}

function FilterSelect({ icon, value, options, onChange }) {
  return (
    <label className="inline-flex items-center gap-2 px-2.5 py-1.5 border-[1.5px] border-ink bg-paper cursor-pointer">
      <span className="text-ink">{icon}</span>
      <select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="pheme-select bg-transparent border-0 outline-none font-sans text-[13px] text-ink pr-5 pl-0 py-0.5 cursor-pointer"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function SortToggle({ value, onChange }) {
  const t = useT()
  const opts = [
    { id: 'DateDesc', label: t.sortRecent, icon: <Calendar size={12} /> },
    { id: 'Relevance', label: t.sortRelevance },
  ]
  return (
    <div className="inline-flex border-[1.5px] border-ink">
      {opts.map((o, i) => {
        const active = value === o.id
        return (
          <button
            key={o.id}
            type="button"
            onClick={() => onChange(o.id)}
            className={`px-3 py-2 font-mono text-[11px] tracking-[0.8px] uppercase inline-flex items-center gap-1.5 cursor-pointer ${
              active ? 'bg-ink text-paper' : 'bg-transparent text-ink'
            } ${i < opts.length - 1 ? 'border-r-[1.5px] border-ink' : ''}`}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
