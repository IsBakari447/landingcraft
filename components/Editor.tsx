'use client';

import { supabase } from '@/lib/supabaseClient';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';

export type BlockType =
  | 'headline'
  | 'subheadline'
  | 'paragraph'
  | 'button'
  | 'image'
  | 'hero'
  | 'section';

export type Block = {
  type: BlockType;
  text?: string;
  url?: string;

  // HERO
  title?: string;
  subtitle?: string;
  button?: string;

  // SECTION
  blocks?: Block[];
};

export type EditorValue = {
  blocks: Block[];
  theme?: 'light' | 'dark';
};

type EditorProps = {
  value: EditorValue;
  onChange: (val: EditorValue) => void;
};

export default function Editor({ value, onChange }: EditorProps) {
  const blocks = value.blocks || [];

  function updateBlock(index: number, newBlock: Block) {
    const updated = [...blocks];
    updated[index] = newBlock;
    onChange({ ...value, blocks: updated });
  }

  function deleteBlock(index: number) {
    const updated = blocks.filter((_, i) => i !== index);
    onChange({ ...value, blocks: updated });
  }

  function duplicateBlock(index: number) {
    const updated = [...blocks];
    updated.splice(index + 1, 0, { ...blocks[index] });
    onChange({ ...value, blocks: updated });
  }

  function addBlock(type: BlockType) {
    let newBlock: Block;

    switch (type) {
      case 'image':
        newBlock = { type, url: '' };
        break;

      case 'hero':
        newBlock = {
          type: 'hero',
          title: 'Titre principal',
          subtitle: 'Sous‑titre inspirant',
          button: 'Appel à l’action',
        };
        break;

      case 'section':
        newBlock = {
          type: 'section',
          blocks: [],
        };
        break;

      default:
        newBlock = { type, text: '' };
    }

    const updated = [...blocks, newBlock];
    onChange({ ...value, blocks: updated });
  }

  function onDragEnd(result: DropResult) {
    if (!result.destination) return;

    const items = Array.from(blocks);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    onChange({ ...value, blocks: items });
  }

  return (
    <div className="space-y-5">

      {/* PALETTE DE BLOCS */}
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {[
          { type: 'headline', label: 'Titre' },
          { type: 'subheadline', label: 'Sous‑titre' },
          { type: 'paragraph', label: 'Paragraphe' },
          { type: 'button', label: 'Bouton' },
          { type: 'image', label: 'Image' },
          { type: 'hero', label: 'Hero' },
          { type: 'section', label: 'Section' },
        ].map((b) => (
          <button
            key={b.type}
            type="button"
            onClick={() => addBlock(b.type as BlockType)}
            className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50"
          >
            + {b.label}
          </button>
        ))}
      </div>

      {/* DRAG & DROP */}
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="blocks">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {blocks.map((block, i) => (
                <Draggable key={i} draggableId={`block-${i}`} index={i}>
                  {(provided) => (
                    <div
                      className="mb-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      {/* HEADER DU BLOC */}
                      <div className="flex justify-between items-center mb-2">
                        <p className="text-xs font-bold uppercase tracking-wide text-slate-400">{block.type}</p>

                        <div className="flex gap-3 text-xs">
                          <button
                            onClick={() => duplicateBlock(i)}
                            className="font-bold text-slate-500 hover:text-slate-900"
                          >
                            Dupliquer
                          </button>

                          <button
                            onClick={() => deleteBlock(i)}
                            className="font-bold text-red-600 hover:text-red-700"
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>

                      {/* BLOC TEXTE */}
                      {(block.type === 'headline' ||
                        block.type === 'subheadline' ||
                        block.type === 'paragraph' ||
                        block.type === 'button') && (
                        <input
                          className="w-full rounded-md border border-slate-300 bg-white p-3 text-slate-950"
                          value={block.text || ''}
                          onChange={(e) =>
                            updateBlock(i, {
                              ...block,
                              text: e.target.value,
                            })
                          }
                        />
                      )}

                      {/* BLOC IMAGE */}
                      {block.type === 'image' && (
                        <>
                          <input
                            type="file"
                            accept="image/*"
                            className="mb-2 w-full rounded-md border border-slate-300 bg-white p-2 text-sm text-slate-700"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;

                              const fileName = `${Date.now()}-${file.name}`;

                              const { error } = await supabase.storage
                                .from('images')
                                .upload(fileName, file);

                              if (!error) {
                                const { data } = supabase.storage
                                  .from('images')
                                  .getPublicUrl(fileName);

                                updateBlock(i, {
                                  ...block,
                                  url: data.publicUrl,
                                });
                              }
                            }}
                          />

                          {block.url && (
                            <img
                              src={block.url}
                              alt=""
                              className="mx-auto mt-2 max-h-40 rounded-md object-cover"
                            />
                          )}
                        </>
                      )}

                      {/* BLOC HERO */}
                      {block.type === 'hero' && (
                        <div className="space-y-2">
                          <input
                            className="w-full rounded-md border border-slate-300 bg-white p-3 text-slate-950"
                            value={block.title}
                            onChange={(e) =>
                              updateBlock(i, {
                                ...block,
                                title: e.target.value,
                              })
                            }
                          />
                          <input
                            className="w-full rounded-md border border-slate-300 bg-white p-3 text-slate-950"
                            value={block.subtitle}
                            onChange={(e) =>
                              updateBlock(i, {
                                ...block,
                                subtitle: e.target.value,
                              })
                            }
                          />
                          <input
                            className="w-full rounded-md border border-slate-300 bg-white p-3 text-slate-950"
                            value={block.button}
                            onChange={(e) =>
                              updateBlock(i, {
                                ...block,
                                button: e.target.value,
                              })
                            }
                          />
                        </div>
                      )}

                      {/* BLOC SECTION */}
                      {block.type === 'section' && (
                        <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
                          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">Section</p>

                          <Editor
                            value={{ blocks: block.blocks || [] }}
                            onChange={(val) =>
                              updateBlock(i, {
                                ...block,
                                blocks: val.blocks,
                              })
                            }
                          />
                        </div>
                      )}
                    </div>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}
