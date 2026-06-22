import type { Block } from "@/components/Editor";

type BlockRendererProps = {
  blocks: Block[];
  theme: "light" | "dark";
};

function renderBlock(block: Block, index: number, isDark: boolean) {
  const mutedText = isDark ? "text-slate-300" : "text-slate-600";

  if (block.type === "hero") {
    return (
      <section key={index} className="py-14 text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-wide text-emerald-500">
          LandingCraft
        </p>
        <h1 className="mx-auto max-w-4xl text-5xl font-black leading-tight tracking-normal">
          {block.title || "Titre principal"}
        </h1>
        <p className={`mx-auto mt-5 max-w-2xl text-lg leading-8 ${mutedText}`}>
          {block.subtitle || "Sous-titre inspirant"}
        </p>
        <button className="mt-8 rounded-md bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-700">
          {block.button || "Appel a l'action"}
        </button>
      </section>
    );
  }

  if (block.type === "headline") {
    return (
      <h1 key={index} className="text-4xl font-black leading-tight tracking-normal">
        {block.text}
      </h1>
    );
  }

  if (block.type === "subheadline") {
    return (
      <h2 key={index} className="text-2xl font-bold">
        {block.text}
      </h2>
    );
  }

  if (block.type === "paragraph") {
    return (
      <p key={index} className={`text-lg leading-8 ${mutedText}`}>
        {block.text}
      </p>
    );
  }

  if (block.type === "button") {
    return (
      <button
        key={index}
        className="rounded-md bg-slate-950 px-6 py-3 font-bold text-white hover:bg-slate-800"
      >
        {block.text || "Commencer"}
      </button>
    );
  }

  if (block.type === "image" && block.url) {
    return (
      <img
        key={index}
        src={block.url}
        alt=""
        className="mx-auto max-h-[520px] w-full rounded-lg object-cover shadow-xl"
      />
    );
  }

  if (block.type === "section") {
    return (
      <section
        key={index}
        className={`rounded-lg border p-8 ${
          isDark ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"
        }`}
      >
        <div className="space-y-5">
          {(block.blocks || []).map((child, childIndex) =>
            renderBlock(child, childIndex, isDark),
          )}
        </div>
      </section>
    );
  }

  return null;
}

export default function BlockRenderer({ blocks, theme }: BlockRendererProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen px-6 py-12 ${
        isDark ? "bg-slate-950 text-white" : "bg-[#f7f8fb] text-slate-950"
      }`}
    >
      <div className="mx-auto max-w-5xl space-y-8">
        {blocks.length > 0 ? (
          blocks.map((block, index) => renderBlock(block, index, isDark))
        ) : (
          <section className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            Aucun bloc a afficher.
          </section>
        )}
      </div>
    </div>
  );
}
