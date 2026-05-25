import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { Search, ArrowRight, X } from 'lucide-react'
import { useT } from '../i18n/LangProvider.jsx'

// SearchBar mit forwardRef — Parent kann jederzeit `.focus()` aufrufen
// (z. B. via Keyboard-Shortcut `/`).
const SearchBar = forwardRef(function SearchBar(
  { value, onChange, onSubmit, hero = true, autoFocus = true, placeholder },
  ref,
) {
  const t = useT()
  const inputRef = useRef(null)

  // Setzt nur die `focus`-Methode nach außen frei, nichts Weiteres.
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
  }), [])

  useEffect(() => {
    if (autoFocus && inputRef.current) inputRef.current.focus()
  }, [autoFocus])

  const heightClass = hero ? 'h-[84px]' : 'h-[56px]'
  const inputFontClass = hero ? 'text-[44px]' : 'text-[26px]'
  const iconBoxClass = hero ? 'min-w-[84px] px-1' : 'min-w-[56px] px-0.5'

  function handleSubmit(e) {
    e.preventDefault()
    onSubmit(value)
  }

  const placeholderText =
    placeholder ?? (hero ? t.searchHeroPlaceholder : t.searchRefinePlaceholder)

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center border-y-[1.5px] border-ink bg-transparent relative"
    >
      <span
        className={`flex items-center justify-center bg-blue text-white border-r-[1.5px] border-ink ${iconBoxClass} ${heightClass}`}
      >
        <Search size={hero ? 26 : 20} strokeWidth={2.2} />
      </span>

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholderText}
        className={`flex-1 min-w-0 border-0 outline-none bg-transparent font-serif ${inputFontClass} ${heightClass} px-5 sm:px-6 text-ink tracking-[-0.5px] placeholder:text-muted-2`}
      />

      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          aria-label="Suche leeren"
          className={`flex items-center px-3.5 ${heightClass} text-muted border-l-[1.5px] border-ink bg-transparent cursor-pointer`}
        >
          <X size={20} />
        </button>
      )}

      <button
        type="submit"
        className={`flex items-center gap-2.5 px-5 sm:px-6 ${heightClass} bg-ink text-paper font-mono font-medium ${hero ? 'text-[14px]' : 'text-[13px]'} tracking-[1.2px] uppercase border-l-[1.5px] border-ink cursor-pointer`}
      >
        <span className="hidden sm:inline">{t.nav.news === 'nachrichten' ? 'suchen' : 'search'}</span>
        <ArrowRight size={hero ? 20 : 16} />
      </button>
    </form>
  )
})

export default SearchBar
