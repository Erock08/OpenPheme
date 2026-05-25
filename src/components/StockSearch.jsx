import { useState } from 'react'
import { Search, Plus } from 'lucide-react'

/**
 * Kompakte Suchleiste für den Stocks-Screen.
 *
 *  - Tippen filtert die Watchlist live (Substring auf Symbol + Name).
 *  - Enter-Drücken: gibt den getrimmten String an `onSubmit` weiter.
 *  - „+"-Button: ruft `onAddCustom(value)` auf, sodass eigene Ticker
 *    in die Watchlist aufgenommen werden können.
 */
export default function StockSearch({ value, onChange, onSubmit, onAddCustom, hasMatch, placeholder }) {
  const showAdd = value.trim().length > 0 && !hasMatch

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit?.(value) }}
      className="flex items-center border-[1.5px] border-ink bg-paper h-[48px]"
    >
      <span className="flex items-center justify-center w-[48px] h-full bg-blue text-white border-r-[1.5px] border-ink">
        <Search size={18} strokeWidth={2.2} />
      </span>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || 'Suche Aktie, Ticker oder Begriff…'}
        className="flex-1 min-w-0 h-full bg-transparent border-0 outline-none px-4 font-sans text-[15px] text-ink placeholder:text-muted-2"
      />

      {showAdd && (
        <button
          type="button"
          onClick={() => onAddCustom?.(value)}
          className="flex items-center gap-1.5 h-full px-4 bg-yellow text-ink border-l-[1.5px] border-ink cursor-pointer font-mono text-[11px] font-medium tracking-[1.2px] uppercase"
        >
          <Plus size={14} strokeWidth={2.5} />
          <span className="hidden sm:inline">hinzufügen</span>
        </button>
      )}
    </form>
  )
}
