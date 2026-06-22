"use client";

import { localeLabels, locales } from "@/lib/i18n";
import { useI18n } from "@/components/LanguageProvider";

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="inline-flex rounded-md border border-slate-200 bg-white p-1 shadow-sm">
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => setLocale(item)}
          className={`rounded px-3 py-1.5 text-sm font-black transition ${
            locale === item
              ? "bg-slate-950 text-white"
              : "text-slate-500 hover:text-slate-950"
          }`}
          aria-pressed={locale === item}
        >
          {localeLabels[item]}
        </button>
      ))}
    </div>
  );
}
