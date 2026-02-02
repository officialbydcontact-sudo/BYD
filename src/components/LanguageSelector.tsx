import { useState, useRef, useEffect } from 'react'
import { useLocale, type Locale } from '../context/LocaleContext'

interface LanguageOption {
  locale: Locale
  label: string
  flag: string
}

const LANGUAGES: LanguageOption[] = [
  { locale: 'en', label: 'ENGLISH', flag: '🇺🇸' },
  { locale: 'de', label: 'GERMAN', flag: '🇩🇪' },
  { locale: 'fr', label: 'FRENCH', flag: '🇫🇷' },
  { locale: 'es', label: 'SPANISH', flag: '🇪🇸' },
  { locale: 'pt', label: 'PORTUGUESE', flag: '🇵🇹' },
  { locale: 'it', label: 'ITALIAN', flag: '🇮🇹' },
  { locale: 'ru', label: 'RUSSIAN', flag: '🇷🇺' },
  { locale: 'ja', label: 'JAPANESE', flag: '🇯🇵' },
  { locale: 'zh-CN', label: 'CHINESE', flag: '🇨🇳' },
  { locale: 'zh-TW', label: 'TAIWANESE', flag: '🇹🇼' },
  { locale: 'ko', label: 'KOREAN', flag: '🇰🇷' },
  { locale: 'en-SG', label: 'SINGAPORE', flag: '🇸🇬' },
  { locale: 'zh-HK', label: 'HONG KONG', flag: '🇭🇰' },
]

export function LanguageSelector() {
  const { locale, setLocale } = useLocale()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const current = LANGUAGES.find((l) => l.locale === locale) ?? LANGUAGES[0]

  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-white hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white/40"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Select language"
      >
        <span className="text-lg leading-none" aria-hidden>
          {current.flag}
        </span>
        <span className="text-sm font-medium hidden sm:inline">{current.label}</span>
        <svg
          className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full z-50 mt-2 min-w-[180px] rounded-xl border border-white/10 bg-byd-gray shadow-xl py-1"
          role="menu"
        >
          {LANGUAGES.map((opt) => (
            <button
              key={opt.locale}
              type="button"
              role="menuitem"
              onClick={() => {
                setLocale(opt.locale)
                setOpen(false)
              }}
              className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors ${
                opt.locale === locale
                  ? 'bg-blue-600 text-white'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <span className="text-lg leading-none" aria-hidden>
                {opt.flag}
              </span>
              <span className="font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
