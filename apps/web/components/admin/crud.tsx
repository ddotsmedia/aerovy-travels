"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus, Trash2, Pencil, X, Eye, EyeOff } from "lucide-react";

export type Field = {
  key: string;
  label: string;
  type:
    | "text"
    | "textarea"
    | "number"
    | "select"
    | "checkbox"
    | "datetime"
    | "lines"
    | "itinerary"
    | "hotels";
  options?: string[];
  help?: string;
};

type Row = Record<string, unknown> & { id: string };

const inp = "admin-input w-full rounded-md border px-3 py-2 text-base md:text-sm";

// "Day title | description" per line <-> [{day,title,desc}]
const itinToText = (v: unknown) =>
  ((v as { day: number; title: string; desc: string }[]) ?? [])
    .map((i) => `${i.title} | ${i.desc}`)
    .join("\n");
const textToItin = (t: string) =>
  t
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l, i) => {
      const [title, ...rest] = l.split("|");
      return { day: i + 1, title: (title ?? "").trim(), desc: rest.join("|").trim() };
    });
const hotelsToText = (v: unknown) =>
  ((v as { tier: string; name: string }[]) ?? []).map((h) => `${h.tier} | ${h.name}`).join("\n");
const textToHotels = (t: string) =>
  t
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => {
      const [tier, ...rest] = l.split("|");
      return { tier: (tier ?? "").trim(), name: rest.join("|").trim() };
    });
const toLocal = (iso: unknown) => {
  if (!iso) return "";
  const d = new Date(String(iso));
  return Number.isNaN(d.getTime())
    ? ""
    : new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export function AdminCrud({
  collection,
  title,
  fields,
  columns,
  blank,
  sampleBadge = false,
  canAdd = true,
  canDelete = true,
  toggle,
}: {
  collection: string;
  title: string;
  fields: Field[];
  columns: { key: string; label: string; render?: (r: Row) => string }[];
  blank: Record<string, unknown>;
  sampleBadge?: boolean;
  canAdd?: boolean;
  canDelete?: boolean;
  // Eye button: flips `key` between `on` and `off` (e.g. visible true/false, status published/draft).
  toggle?: { key: string; on: unknown; off: unknown };
}) {
  const [rows, setRows] = useState<Row[]>([]);
  const [edit, setEdit] = useState<Row | null>(null);
  const [text, setText] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const r = await fetch(`/api/admin/${collection}`);
    if (r.ok) setRows(((await r.json()) as { rows: Row[] }).rows);
  }, [collection]);
  useEffect(() => {
    void load();
  }, [load]);

  function open(row: Row) {
    setEdit(row);
    setMsg("");
    const t: Record<string, string> = {};
    for (const f of fields) {
      const v = row[f.key];
      if (f.type === "lines") t[f.key] = ((v as string[]) ?? []).join("\n");
      else if (f.type === "itinerary") t[f.key] = itinToText(v);
      else if (f.type === "hotels") t[f.key] = hotelsToText(v);
      else if (f.type === "datetime") t[f.key] = toLocal(v);
    }
    setText(t);
  }

  async function save() {
    if (!edit) return;
    const body: Record<string, unknown> = { ...edit };
    for (const f of fields) {
      if (f.type === "lines")
        body[f.key] = (text[f.key] ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      if (f.type === "itinerary") body[f.key] = textToItin(text[f.key] ?? "");
      if (f.type === "hotels") body[f.key] = textToHotels(text[f.key] ?? "");
      if (f.type === "datetime")
        body[f.key] = text[f.key] ? new Date(text[f.key]!).toISOString() : "";
    }
    const r = await fetch(`/api/admin/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (r.ok) {
      setEdit(null);
      await load();
    } else setMsg(((await r.json()) as { error?: string }).error ?? "Save failed");
  }

  async function flip(r: Row) {
    if (!toggle) return;
    const next = { ...r, [toggle.key]: r[toggle.key] === toggle.on ? toggle.off : toggle.on };
    const res = await fetch(`/api/admin/${collection}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    if (res.ok) await load();
    else setMsg(((await res.json()) as { error?: string }).error ?? "Update failed");
  }

  async function del(id: string) {
    if (!window.confirm("Delete this item?")) return;
    await fetch(`/api/admin/${collection}?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="min-w-0 text-2xl font-bold break-words text-white md:text-3xl">{title}</h1>
        {canAdd && (
          <button
            onClick={() => open({ ...blank, id: "" } as Row)}
            className="admin-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold"
          >
            <Plus className="size-4" /> Add
          </button>
        )}
      </div>
      {msg && !edit && <p className="text-sm text-red-400">{msg}</p>}

      <div className="admin-card rounded-xl border md:overflow-x-auto">
        <table className="w-full text-left text-sm text-white">
          <thead className="admin-text-muted text-xs uppercase">
            <tr>
              {columns.map((c) => (
                <th key={c.key} className="px-4 py-3">
                  {c.label}
                </th>
              ))}
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="admin-border border-t">
                {columns.map((c, i) => (
                  <td key={c.key} className="px-4 py-3">
                    {c.render ? c.render(r) : String(r[c.key] ?? "")}
                    {i === 0 && sampleBadge && r.sample ? (
                      <span className="admin-accent-bg admin-accent ms-2 rounded px-2 py-0.5 text-[10px] uppercase">
                        sample - hidden from public (deals/ticker) until saved
                      </span>
                    ) : null}
                  </td>
                ))}
                <td className="px-4 py-3 text-right whitespace-nowrap md:text-right">
                  {toggle && (
                    <button
                      aria-label={r[toggle.key] === toggle.on ? "Hide" : "Show"}
                      title={r.sample ? "Edit and save first" : undefined}
                      disabled={Boolean(r.sample)}
                      onClick={() => flip(r)}
                      className="inline-flex size-11 items-center justify-center disabled:opacity-40 md:size-auto md:p-2"
                    >
                      {r[toggle.key] === toggle.on ? (
                        <Eye className="size-4" />
                      ) : (
                        <EyeOff className="size-4" />
                      )}
                    </button>
                  )}
                  <button
                    aria-label="Edit"
                    onClick={() => open(r)}
                    className="inline-flex size-11 items-center justify-center md:size-auto md:p-2"
                  >
                    <Pencil className="size-4" />
                  </button>
                  {canDelete && (
                    <button
                      aria-label="Delete"
                      onClick={() => del(r.id)}
                      className="ms-2 inline-flex size-11 items-center justify-center text-red-400 md:size-auto md:p-2"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="admin-text-muted px-4 py-8 text-center">
                  Nothing here yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {edit && (
        <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-black/70 md:items-start md:overflow-y-auto md:p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={edit.id ? "Edit" : "New"}
            className="admin-card h-full w-full max-w-2xl space-y-4 overflow-y-auto p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-white md:h-auto md:overflow-visible md:rounded-xl md:border md:p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{edit.id ? "Edit" : "New"}</h2>
              <button
                aria-label="Close"
                onClick={() => setEdit(null)}
                className="inline-flex size-11 items-center justify-center"
              >
                <X className="size-5" />
              </button>
            </div>
            {fields.map((f) => (
              <label key={f.key} className="block text-sm">
                <span className="admin-text-secondary mb-1 block">{f.label}</span>
                {f.type === "textarea" && (
                  <textarea
                    rows={4}
                    className={inp}
                    value={String(edit[f.key] ?? "")}
                    onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })}
                  />
                )}
                {(f.type === "lines" || f.type === "itinerary" || f.type === "hotels") && (
                  <textarea
                    rows={f.type === "lines" ? 4 : 6}
                    className={inp}
                    value={text[f.key] ?? ""}
                    onChange={(e) => setText({ ...text, [f.key]: e.target.value })}
                  />
                )}
                {(f.type === "text" || f.type === "number") && (
                  <input
                    type={f.type}
                    className={inp}
                    value={String(edit[f.key] ?? "")}
                    onChange={(e) =>
                      setEdit({
                        ...edit,
                        [f.key]: f.type === "number" ? e.target.value : e.target.value,
                      })
                    }
                  />
                )}
                {f.type === "datetime" && (
                  <input
                    type="datetime-local"
                    className={inp}
                    value={text[f.key] ?? ""}
                    onChange={(e) => setText({ ...text, [f.key]: e.target.value })}
                  />
                )}
                {f.type === "select" && (
                  <select
                    className={inp}
                    value={String(edit[f.key] ?? "")}
                    onChange={(e) => setEdit({ ...edit, [f.key]: e.target.value })}
                  >
                    {f.options?.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
                {f.type === "checkbox" && (
                  <input
                    type="checkbox"
                    checked={Boolean(edit[f.key])}
                    onChange={(e) => setEdit({ ...edit, [f.key]: e.target.checked })}
                  />
                )}
                {f.help && <span className="admin-text-muted mt-1 block text-xs">{f.help}</span>}
              </label>
            ))}
            {msg && <p className="text-sm text-red-400">{msg}</p>}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3">
              <button
                onClick={() => setEdit(null)}
                className="min-h-11 rounded-full border border-white/20 px-5 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={save}
                className="admin-button min-h-11 rounded-full px-6 py-2 text-sm font-semibold"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
