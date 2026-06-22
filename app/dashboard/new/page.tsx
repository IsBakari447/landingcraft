"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Editor from "@/components/Editor";
import type { EditorValue } from "@/components/Editor";
import TemplateGallery from "@/components/TemplateGallery";
import ThemeSelector from "@/components/ThemeSelector";
import { supabase } from "@/lib/supabaseClient";

type EditorConfig = Required<EditorValue>;

const emptyConfig: EditorConfig = {
  blocks: [],
  theme: "light",
};

function slugify(value: string) {
  return (
    value
      .toLowerCase()
      .trim()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `page-${Date.now()}`
  );
}

export default function NewPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [config, setConfig] = useState<EditorConfig>(emptyConfig);
  const [step, setStep] = useState<"template" | "edit">("template");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function createPage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSaving(true);

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.push("/login");
      return;
    }

    const { error: insertError } = await supabase.from("pages").insert({
      user_id: session.user.id,
      title: title.trim(),
      slug: slugify(title),
      config_json: config,
      published: true,
    });

    setSaving(false);

    if (insertError) {
      setError(insertError.message);
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#f7f8fb] px-6 py-8 text-slate-950">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-emerald-700">
              Nouvelle landing page
            </p>
            <h1 className="mt-2 text-4xl font-black">Choisir et personnaliser</h1>
          </div>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-slate-400"
          >
            Retour dashboard
          </button>
        </div>

        {step === "template" ? (
          <section>
            <h2 className="mb-3 text-2xl font-black">Choisissez un point de depart</h2>
            <p className="mb-6 max-w-2xl text-slate-600">
              Vous pourrez modifier tous les blocs a l&apos;etape suivante.
            </p>
            <TemplateGallery
              onSelect={(template) => {
                setConfig({
                  blocks: template.blocks,
                  theme: template.theme || "light",
                });
                setStep("edit");
              }}
            />
          </section>
        ) : (
          <form onSubmit={createPage} className="grid gap-6 lg:grid-cols-[380px_1fr]">
            <aside className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <label className="block text-sm font-bold text-slate-700">
                Nom de la page
                <input
                  className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-3 text-slate-950"
                  placeholder="Ex: Offre coaching B2B"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                />
              </label>

              <div className="mt-5">
                <p className="mb-2 text-sm font-bold text-slate-700">Theme</p>
                <ThemeSelector
                  value={config.theme}
                  onChange={(theme) =>
                    setConfig({ ...config, theme: theme as "light" | "dark" })
                  }
                />
              </div>

              {error ? (
                <div className="mt-5 rounded-md border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-700">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={saving}
                className="mt-6 w-full rounded-md bg-emerald-600 px-4 py-3 font-bold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Enregistrement..." : "Publier la page"}
              </button>
            </aside>

            <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <Editor
                value={config}
                onChange={(value) => setConfig({ ...config, ...value })}
              />
            </section>
          </form>
        )}
      </div>
    </main>
  );
}
