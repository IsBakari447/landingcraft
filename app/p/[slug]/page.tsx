import type { Metadata } from "next";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import BlockRenderer from "@/components/BlockRenderer";
import type { Block, EditorValue } from "@/components/Editor";

export const revalidate = 0;

type PageProps = {
  params: Promise<{ slug: string }>;
};

type PageRecord = {
  title: string;
  slug: string;
  config_json: EditorValue | null;
};

async function getSupabase() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    },
  );
}

function getHeadline(blocks: Block[]) {
  const headline = blocks.find(
    (block) => block.type === "headline" || block.type === "hero",
  );

  if (!headline) return null;
  return headline.type === "hero" ? headline.title : headline.text;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await getSupabase();

  const { data } = await supabase
    .from("pages")
    .select("title,slug,config_json")
    .eq("slug", slug)
    .single();

  if (!data) {
    return {
      title: "Page introuvable - LandingCraft",
      description: "Cette page n'existe pas.",
    };
  }

  const page = data as PageRecord;
  const blocks = page.config_json?.blocks || [];
  const title = getHeadline(blocks) || page.title;

  return {
    title,
    description: "Page creee avec LandingCraft",
    openGraph: {
      title,
      description: "Page creee avec LandingCraft",
      url: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/p/${page.slug}`,
    },
  };
}

export default async function PublicPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await getSupabase();

  const { data, error } = await supabase
    .from("pages")
    .select("title,slug,config_json")
    .eq("slug", slug)
    .single();

  if (!data || error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f8fb] px-6 text-slate-800">
        <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-3xl font-black">Page introuvable</h1>
          <p className="mt-3 text-slate-500">
            Cette landing page n&apos;est pas disponible.
          </p>
        </div>
      </main>
    );
  }

  const page = data as PageRecord;
  const config = page.config_json || { blocks: [], theme: "light" };

  return (
    <main>
      <BlockRenderer
        blocks={config.blocks || []}
        theme={config.theme || "light"}
      />
    </main>
  );
}
