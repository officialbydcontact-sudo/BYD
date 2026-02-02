import { GiveawayForm } from './components/GiveawayForm'
import { LanguageSelector } from './components/LanguageSelector'
import { useT } from './context/LocaleContext'

// Real BYD Atto 3 image (Wikimedia Commons, CC BY-SA 4.0 - Alexander Migl)
const BYD_BACKGROUND_IMAGE =
  'https://upload.wikimedia.org/wikipedia/commons/9/9c/BYD_Atto_3_1X7A6493.jpg'

export default function App() {
  const t = useT()

  return (
    <div className="min-h-screen relative">
      {/* Real BYD car background – prominent, with light scrim for readability */}
      <div
        className="fixed inset-0 -z-10 bg-byd-dark"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${BYD_BACKGROUND_IMAGE})`,
          }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/70"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto max-w-2xl px-4 py-8 sm:py-12 lg:py-16">
        <header className="mb-8 sm:mb-10">
          <div className="flex items-center justify-between gap-3 mb-6">
            <span className="text-xl font-bold text-white tracking-tight">BYD</span>
            <LanguageSelector />
          </div>
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-lg">
              {t('appTitle')}
            </h1>
            <p className="mt-2 text-gray-200 text-sm sm:text-base drop-shadow-md">
              {t('appSubtitle')}
            </p>
          </div>
        </header>

        <main className="rounded-2xl border border-white/20 bg-byd-dark/95 shadow-2xl p-4 sm:p-6 lg:p-8">
          <GiveawayForm />
        </main>

        <footer className="mt-8 text-center text-gray-300 text-xs drop-shadow">
          {t('footer')}
        </footer>
      </div>
    </div>
  )
}
