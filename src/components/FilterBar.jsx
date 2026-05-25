import { Filter, Globe, Calendar } from 'lucide-react'

// Sprach- und Länder-Auswahl, abgebildet auf GDELT-Parameterwerte.
const LANGS = [
  { label: 'Alle Sprachen', value: '' },
  { label: 'Deutsch', value: 'german' },
  { label: 'Englisch', value: 'english' },
  { label: 'Französisch', value: 'french' },
  { label: 'Spanisch', value: 'spanish' },
  { label: 'Italienisch', value: 'italian' },
  { label: 'Portugiesisch', value: 'portuguese' },
  { label: 'Japanisch', value: 'japanese' },
]

const COUNTRIES = [
  { label: 'Alle Länder', value: '' },
  { label: 'Deutschland', value: 'GM' },
  { label: 'USA', value: 'US' },
  { label: 'Großbritannien', value: 'UK' },
  { label: 'Frankreich', value: 'FR' },
  { label: 'Spanien', value: 'SP' },
  { label: 'Japan', value: 'JA' },
  { label: 'Brasilien', value: 'BR' },
  { label: 'Indien', value: 'IN' },
  { label: 'Kanada', value: 'CA' },
  { label: 'Australien', value: 'AS' },
]

// Sticky-Filterleiste mit Sortier-Toggle (DateDesc / Relevance).
export default function FilterBar({
  sourceLang,
  sourceCountry,
  sort,
  onChange,
  total,
  loading,
}) {
  return (
    <div className="border-y-[1.5px] border-ink bg-paper">
      <div className="mx-auto max-w-[1440px] flex flex-wrap items-center gap-4 px-7 py-3.5">
        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[1.2px] uppercase text-muted">
          <Filter size={14} /> Filter
        </div>

        <FilterSelect
          icon={<Globe size={14} />}
          value={sourceLang}
          options={LANGS}
          onChange={(v) => onChange({ sourceLang: v })}
        />
        <FilterSelect
          icon={<Globe size={14} />}
          value={sourceCountry}
          options={COUNTRIES}
          onChange={(v) => onChange({ sourceCountry: v })}
        />

        {/* Sortier-Toggle als Bauhaus-Segmentschalter */}
        <SortToggle value={sort} onChange={(v) => onChange({ sort: v })} />

        <div className="flex-1" />

        <div className="hidden md:block font-mono text-[11px] tracking-[0.6px] uppercase text-muted">
          {loading ? 'lade…' : `${total} ${total === 1 ? 'treffer' : 'treffer'}`}
        </div>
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
  const opts = [
    { id: 'DateDesc', label: 'Neueste', icon: <Calendar size={12} /> },
    { id: 'Relevance', label: 'Relevanz' },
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
