import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

interface SectionRow {
  id: number;
  key: string;
  label: string;
  sort_order: number;
  is_visible: boolean;
}

export function HomepagePage() {
  const [sections, setSections] = useState<SectionRow[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    adminFetch<{ data: SectionRow[] }>("/admin/homepage-sections")
      .then((body) => setSections(body.data))
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Could not load homepage sections."));
  }, []);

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

  return (
    <div className="space-y-4">
      <h1 className="font-display text-4xl font-semibold">Homepage</h1>
      <p className="max-w-2xl text-sm text-ink-muted">
        Hide a section or change its order. Featured products are chosen on each product. Featured categories are chosen on each category and replace the homepage circles only after at least one is featured.
      </p>
      {notice ? <p className="text-sm text-forest">{notice}</p> : null}
      {error ? <p className="text-sm text-chilli">{error}</p> : null}
      <ul className="divide-y divide-parchment rounded-2xl border border-parchment bg-white">
        {sections.map((section) => (
          <li key={section.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
            <div>
              <p className="font-semibold">{section.label}</p>
              <p className="text-ink-muted">{section.is_visible ? "Visible" : "Hidden"}</p>
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xs font-medium text-ink-muted">Order
                <input
                  type="number"
                  min="0"
                  defaultValue={section.sort_order}
                  onBlur={(event) => {
                    const next = Number(event.target.value);
                    if (next !== section.sort_order) save(section, { sort_order: next });
                  }}
                  className="ml-2 w-16 rounded-lg border border-parchment px-2 py-1 text-ink"
                />
              </label>
              <button type="button" className="font-semibold" onClick={() => save(section, { is_visible: !section.is_visible })}>
                {section.is_visible ? "Hide" : "Show"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
