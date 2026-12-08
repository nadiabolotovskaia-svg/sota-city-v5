import { useState } from 'react';
import { ExternalLink, Hexagon, X } from 'lucide-react';
import { FACTIONS, TELEGRAM_BOT_URL, ZONES, type ZoneColor } from './config';

type LegalDocKey = 'offer' | 'privacy' | 'rules';

const LEGAL_DOCS: Record<LegalDocKey, { title: string; body: string }> = {
  offer: {
    title: 'Оферта',
    body: 'Публичная оферта сервиса «Сота Сити». Условия приобретения и активации игровых ячеек в районах города определяются действующими правилами проекта.',
  },
  privacy: {
    title: 'Политика ПД',
    body: 'Политика обработки персональных данных сервиса «Сота Сити». Обработка данных осуществляется исключительно для идентификации игроков и работы игровых механик.',
  },
  rules: {
    title: 'Правила',
    body: 'Правила игры «Сота Сити»: выбирайте район, присоединяйтесь к одной из фракций и развивайте территорию города. Первая ячейка в районе «Стартовый улей» доступна бесплатно.',
  },
};

const ZONE_ACCENT_STYLES: Record<ZoneColor, string> = {
  amber: 'border-amber-500/30 bg-amber-500/5 text-amber-300',
  cyan: 'border-cyan-500/30 bg-cyan-500/5 text-cyan-300',
  gray: 'border-gray-600/50 bg-gray-800/60 text-gray-300',
};

export default function App() {
  const [activeDoc, setActiveDoc] = useState<LegalDocKey | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-md"
          >
            <Hexagon className="h-5 w-5 text-amber-400 shrink-0" aria-hidden="true" />
            <span className="font-display">Сота Сити</span>
          </a>

          <a
            href={TELEGRAM_BOT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-gray-950 transition-colors duration-150 hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>Telegram-бот</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Main Layout Skeleton */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        {/* Centered Map Canvas Placeholder */}
        <section
          aria-label="Игровая карта"
          className="flex flex-1 min-h-[420px] items-center justify-center rounded-2xl border border-dashed border-gray-700 bg-gray-800/40 p-8 text-center"
        >
          <div className="flex flex-col items-center gap-3">
            <Hexagon className="h-10 w-10 text-gray-500" aria-hidden="true" />
            <p className="font-display text-lg font-semibold text-gray-200">
              Map Canvas will be here
            </p>
            <p className="text-sm text-gray-400 max-w-md">
              Центральная область интерактивной гексагональной карты города
            </p>
          </div>
        </section>

        {/* Zones & Factions Reference Strip from config.ts */}
        <section
          aria-label="Районы и фракции"
          className="grid gap-4 lg:grid-cols-4"
        >
          {ZONES.map((zone) => (
            <div
              key={zone.id}
              className={`rounded-xl border p-4 ${ZONE_ACCENT_STYLES[zone.color]}`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-white">
                  {zone.name}
                </h2>
                <span className="font-mono-tabular text-sm font-semibold">
                  {zone.priceRub} ₽
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-gray-400 font-mono-tabular">
                <span>{zone.total.toLocaleString('ru-RU')} ячеек</span>
                {zone.freeFirst && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-gray-300">Первая бесплатно</span>
                  </>
                )}
              </div>
            </div>
          ))}

          <div className="rounded-xl border border-gray-800 bg-gray-800/40 p-4">
            <h2 className="font-display text-base font-semibold text-white">
              Фракции
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">
              {FACTIONS.join(' · ')}
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-gray-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 text-sm text-gray-400 sm:px-6">
          <span>Сота Сити</span>
          <nav aria-label="Правовая информация" className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveDoc('offer')}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            >
              Оферта
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('privacy')}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            >
              Политика ПД
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('rules')}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded"
            >
              Правила
            </button>
          </nav>
        </div>
      </footer>

      {/* Document Info Modal */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-gray-700 bg-gray-900 p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h2 id="legal-modal-title" className="font-display text-lg font-semibold text-white">
                {LEGAL_DOCS[activeDoc].title}
              </h2>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Закрыть"
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-300">
              {LEGAL_DOCS[activeDoc].body}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
