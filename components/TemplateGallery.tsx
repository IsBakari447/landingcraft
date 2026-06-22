'use client';

import type { EditorValue } from "@/components/Editor";

const templates: Record<string, EditorValue> = {
  hero: {
    blocks: [
      { type: 'headline', text: 'Bienvenue sur ma page' },
      { type: 'paragraph', text: 'Voici un texte d’introduction.' },
      { type: 'button', text: 'Commencer' },
    ],
    theme: 'light',
  },
  business: {
    blocks: [
      { type: 'headline', text: 'Boostez votre business' },
      { type: 'paragraph', text: 'Une solution simple et efficace.' },
      { type: 'button', text: 'Contactez-nous' },
    ],
    theme: 'dark',
  },
};

export type TemplateValue = EditorValue;

type TemplateGalleryProps = {
  onSelect?: (tpl: TemplateValue) => void;
  onSelectTemplate?: (templateId: string) => void;
};

const labels: Record<string, string> = {
  hero: "Lancement rapide",
  business: "Service premium",
};

export default function TemplateGallery({
  onSelect,
  onSelectTemplate,
}: TemplateGalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {Object.entries(templates).map(([key, tpl]) => (
        <button
          key={key}
          type="button"
          onClick={() => {
            onSelect?.(tpl);
            onSelectTemplate?.(key);
          }}
          className="rounded-lg border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-300 hover:shadow-md"
        >
          <span className="text-xs font-bold uppercase tracking-wide text-emerald-700">
            Template
          </span>
          <h4 className="mt-2 text-lg font-black text-slate-950">
            {labels[key]}
          </h4>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            {tpl.blocks.length} blocs preconfigures, theme {tpl.theme}.
          </p>
        </button>
      ))}
    </div>
  );
}
