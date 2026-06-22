"use client";

type PageCardProps = {
  page: {
    id: string;
    title: string;
    slug?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
  };
  onEdit?: () => void;
  onView?: () => void;
};

function formatDate(value?: string | null) {
  if (!value) return "Date inconnue";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default function PageCard({ page, onEdit, onView }: PageCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-black text-slate-950">{page.title}</h3>
          <p className="mt-1 text-sm text-slate-500">
            Creee le {formatDate(page.created_at)}
          </p>
        </div>
        <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
          Publiee
        </span>
      </div>
      <p className="mt-4 truncate rounded-md bg-slate-50 px-3 py-2 text-sm text-slate-500">
        /p/{page.slug || page.id}
      </p>
      <div className="mt-5 flex gap-2">
        <button
          type="button"
          onClick={onEdit}
          className="flex-1 rounded-md bg-slate-950 px-3 py-2 text-sm font-bold text-white hover:bg-slate-800"
        >
          Modifier
        </button>
        <button
          type="button"
          onClick={onView}
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm font-bold text-slate-700 hover:border-slate-400"
        >
          Voir
        </button>
      </div>
    </article>
  );
}
