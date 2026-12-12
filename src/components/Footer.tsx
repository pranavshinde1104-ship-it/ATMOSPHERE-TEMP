import { TranslationDictionary } from '../i18n/translations';

interface FooterProps {
  t: TranslationDictionary;
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t.footer.dataSourceTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-lg">
              {t.footer.dataSourceBody}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {t.footer.disclaimerTitle}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400 max-w-lg">
              {t.footer.disclaimerBody}
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>
            {t.brand} · {t.footer.copyright}
          </span>
          <span>Open-Meteo · OpenStreetMap · Web Speech API</span>
        </div>
      </div>
    </footer>
  );
}
