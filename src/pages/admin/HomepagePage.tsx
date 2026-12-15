import { FormEvent, useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

interface SectionRow {
  id: number;
  key: string;
  label: string;
  title: string | null;
  description: string | null;
  sort_order: number;
  is_visible: boolean;
}

interface BlockRow {
  id: number;
  title: string;
  description: string | null;
  image: string | null;
  cta_text: string | null;
  cta_link: string | null;
  sort_order: number;
  is_visible: boolean;
}

const blankBlock = {
  title: "",
  description: "",
  image: "",
  cta_text: "",
  cta_link: "",
  sort_order: "0",
  is_visible: false,
};

export function HomepagePage() {
  const [sections, setSections] = useState<SectionRow[]>([]);
  const [blocks, setBlocks] = useState<BlockRow[]>([]);
  const [blockForm, setBlockForm] = useState(blankBlock);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  function load() {
    adminFetch<{ data: SectionRow[] }>("/admin/homepage-sections")
      .then((body) => setSections(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load homepage sections."));
    adminFetch<{ data: BlockRow[] }>("/admin/homepage-blocks")
      .then((body) => setBlocks(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load custom sections."));
  }

  useEffect(load, []);

  async function save(section: SectionRow, changes: Partial<SectionRow>) {
    setError("");
    setNotice("");
    try {
      const body = await adminFetch<{ data: SectionRow }>(`/admin/homepage-sections/${section.id}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      });
      setSections((current) => current.map((item) => item.id === section.id ? body.data : item).sort((a, b) => a.sort_order - b.sort_order));
      setNotice("Homepage updated.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not update that section.");
    }
  }

  async function move(section: SectionRow, direction: -1 | 1) {
    const ordered = [...sections].sort((a, b) => a.sort_order - b.sort_order);
    const index = ordered.findIndex((item) => item.id === section.id);
    const neighbor = ordered[index + direction];
    if (!neighbor) return;
    await save(section, { sort_order: neighbor.sort_order });
    await save(neighbor, { sort_order: section.sort_order });
  }

  async function upload(file: File) {
    const data = new FormData();
    data.set("image", file);
    data.set("folder", "banners");
    const result = await adminFetch<{ url: string }>("/admin/uploads", { method: "POST", body: data });
    setBlockForm((current) => ({ ...current, image: result.url }));
  }

  async function saveBlock(event: FormEvent) {
    event.preventDefault();
    setError("");
    try {
      await adminFetch("/admin/homepage-blocks", {
        method: "POST",
        body: JSON.stringify({
          title: blockForm.title,
          description: blockForm.description || null,
          image: blockForm.image || null,
          cta_text: blockForm.cta_text || null,
          cta_link: blockForm.cta_link || null,
          sort_order: Number(blockForm.sort_order),
          is_visible: blockForm.is_visible,
        }),
      });
      setBlockForm(blankBlock);
      setNotice("Custom section saved.");
      load();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save that section.");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] text-chilli uppercase">Storefront</p>
        <h1 className="mt-1 font-display font-semibold">Homepage Sections</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Show, hide, retitle, and reorder the homepage. Featured products and best sellers are chosen on each product. Featured categories are chosen on each category.
        </p>
      </div>
      {notice ? <p className="text-sm text-forest">{notice}</p> : null}
      {error ? <p className="text-sm text-chilli">{error}</p> : null}
      <ul className="divide-y divide-parchment rounded-2xl border border-parchment bg-white">
        {sections.map((section) => (
          <li key={section.id} className="space-y-3 px-4 py-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{section.label}</p>
                <p className="text-ink-muted">{section.is_visible ? "Visible" : "Hidden"} · order {section.sort_order}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" className="font-semibold" onClick={() => move(section, -1)}>Up</button>
                <button type="button" className="font-semibold" onClick={() => move(section, 1)}>Down</button>
                <button type="button" className="font-semibold" onClick={() => save(section, { is_visible: !section.is_visible })}>
                  {section.is_visible ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <input
                defaultValue={section.title ?? ""}
                placeholder="Section title"
                onBlur={(event) => {
                  const next = event.target.value;
                  if (next !== (section.title ?? "")) save(section, { title: next || null });
                }}
                className="rounded-xl border border-parchment px-3 py-2"
              />
              <input
                defaultValue={section.description ?? ""}
                placeholder="Section description"
                onBlur={(event) => {
                  const next = event.target.value;
                  if (next !== (section.description ?? "")) save(section, { description: next || null });
                }}
                className="rounded-xl border border-parchment px-3 py-2"
              />
            </div>
          </li>
        ))}
      </ul>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="font-display text-2xl font-semibold">Custom image and text sections</h2>
          <ul className="mt-4 divide-y divide-parchment rounded-2xl border border-parchment bg-white">
            {blocks.length === 0 ? <li className="px-4 py-6 text-sm text-ink-muted">No custom sections yet.</li> : null}
            {blocks.map((block) => (
              <li key={block.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div>
                  <p className="font-semibold">{block.title}</p>
                  <p className="text-ink-muted">{block.is_visible ? "Visible" : "Hidden"} · order {block.sort_order}</p>
                </div>
                <button type="button" className="text-chilli" onClick={async () => {
                  await adminFetch(`/admin/homepage-blocks/${block.id}`, { method: "DELETE" });
                  setNotice("Custom section deleted.");
                  load();
                }}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={saveBlock} className="space-y-3 rounded-2xl border border-parchment bg-white p-4">
          <h2 className="font-display text-2xl font-semibold">New custom section</h2>
          <input required value={blockForm.title} onChange={(event) => setBlockForm({ ...blockForm, title: event.target.value })} placeholder="Title" className="w-full rounded-xl border border-parchment px-3 py-2" />
          <textarea value={blockForm.description} onChange={(event) => setBlockForm({ ...blockForm, description: event.target.value })} placeholder="Description" rows={3} className="w-full rounded-xl border border-parchment px-3 py-2" />
          <input value={blockForm.cta_text} onChange={(event) => setBlockForm({ ...blockForm, cta_text: event.target.value })} placeholder="Button text" className="w-full rounded-xl border border-parchment px-3 py-2" />
          <input value={blockForm.cta_link} onChange={(event) => setBlockForm({ ...blockForm, cta_link: event.target.value })} placeholder="Button link" className="w-full rounded-xl border border-parchment px-3 py-2" />
          <input type="number" min="0" value={blockForm.sort_order} onChange={(event) => setBlockForm({ ...blockForm, sort_order: event.target.value })} className="w-full rounded-xl border border-parchment px-3 py-2" />
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) upload(file).catch((caught) => setError(caught instanceof Error ? caught.message : "Upload failed."));
          }} />
          {blockForm.image ? <img src={blockForm.image} alt="" className="h-28 w-full rounded-xl object-cover" /> : null}
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={blockForm.is_visible} onChange={(event) => setBlockForm({ ...blockForm, is_visible: event.target.checked })} />
            Visible on the homepage
          </label>
          <button type="submit" className="w-full rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ivory">Save section</button>
        </form>
      </div>
    </div>
  );
}
