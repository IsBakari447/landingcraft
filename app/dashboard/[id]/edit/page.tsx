"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import BlockRenderer from "@/components/BlockRenderer";
import Editor, { EditorValue } from "@/components/Editor";
import ThemeSelector from "@/components/ThemeSelector";
import { supabase } from "@/lib/supabaseClient";

type PageRecord = {
  id: string;
  title: string;
  slug: string | null;
  config_json: EditorValue | null;
};

export default function EditPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const [page, setPage] = useState<PageRecord | null>(null);
  const [config, setConfig] = useState<Required<EditorValue>>({
    blocks: [],
    theme: "light",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const { data, error: loadError } = await supabase
        .from("pages")
        .select("id,title,slug,config_json")
        .eq("id", params.id)
        .single();

      if (loadError || !data) {
        router.push("/dashboard");
        return;
      }

      const record = data as PageRecord;
      setPage(record);
      setConfig({
        blocks: record.config_json?.blocks || [],
        theme: record.config_json?.theme || "light",
      });
      setLoading(false);
    }

    load();
  }, [params.id, router]);

  async function save() {
    setSaving(true);
    setError("");

    const { error: updateError } = await supabase
      .from("pages")
      .update({ config_json: config })
      .eq("id", params.id);

    setSaving(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    router.push("/dashboard");
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Chargement...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f8fb] px-6 py-8 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
              Edition
            </p>
            <h1 className="mt-2 text-4xl font-black">{page?.title}</h1>
            <p className="mt-2 text-slate-500">/p/{page?.slug || page?.id}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => router.push(`/p/${page?.slug || page?.id}`)}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-slate-400"
            >
              Voir
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </header>

        {error ? (
          <div className="mb-6 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
            {error}
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_520px]">
          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <p className="mb-2 text-sm font-bold text-slate-700">Theme</p>
              <ThemeSelector
                value={config.theme}
                onChange={(theme) =>
                  setConfig({ ...config, theme: theme as "light" | "dark" })
                }
              />
            </div>
            <Editor
              value={config}
              onChange={(value) => setConfig({ ...config, ...value })}
            />
          </section>

          <aside className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-4 py-3 text-sm font-bold text-slate-600">
              Apercu
            </div>
            <div className="max-h-[780px] overflow-auto">
              <BlockRenderer blocks={config.blocks} theme={config.theme} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
