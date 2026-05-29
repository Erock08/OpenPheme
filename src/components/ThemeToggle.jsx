import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../theme/ThemeProvider.jsx'
import { useT } from '../i18n/LangProvider.jsx'

// Sonne/Mond-Umschalter im Header. Im Dark Mode gefüllt (ink-BG, paper-Icon),
// im Light Mode transparent mit ink-Icon — exakt wie im Design-Entwurf.
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const t = useT()
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t.themeToLight : t.themeToDark}
      title={dark ? t.themeToLight : t.themeToDark}
      className={`inline-flex items-center justify-center w-9 h-[34px] border-[1.5px] border-ink cursor-pointer ${
        dark ? 'bg-ink text-paper' : 'bg-transparent text-ink'
      }`}
    >
      {dark ? <Sun size={15} strokeWidth={2} /> : <Moon size={15} strokeWidth={2} />}
    </button>
  )
}
