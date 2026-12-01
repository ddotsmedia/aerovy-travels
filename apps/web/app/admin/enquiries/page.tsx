"use client";

import { useCallback, useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

type Inq = {
  id: string;
  createdAt: string;
  source: string;
  name: string;
  phone: string;
  email: string;
  destination: string;
  dates: string;
  travellers: string;
  message: string;
  status: "New" | "Contacted" | "Closed";
};

export default function AdminEnquiries() {
  const [rows, setRows] = useState<Inq[]>([]);
  const load = useCallback(async () => {
    const r = await fetch("/api/admin/inquiries");
    if (r.ok) setRows(((await r.json()) as { rows: Inq[] }).rows);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  async function setStatus(id: string, status: Inq["status"]) {
    await fetch("/api/admin/inquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    await load();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold break-words text-white md:text-3xl">Enquiries</h1>
      <div className="admin-card overflow-x-auto rounded-xl border">
        <table className="w-full text-left text-sm text-white">
          <thead className="admin-text-muted text-xs uppercase">
            <tr>
              {["Date", "Source", "Customer", "Request", "Status"].map((h) => (
                <th key={h} className="px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="admin-border border-t align-top">
                <td className="px-4 py-3 whitespace-nowrap">
                  {r.createdAt.slice(0, 16).replace("T", " ")}
                </td>
                <td className="px-4 py-3">{r.source}</td>
                <td className="px-4 py-3">
                  <p className="font-medium">{r.name}</p>
                  <p className="admin-text-muted">
                    {r.phone} {r.email}
                  </p>
                  {r.phone && (
                    <a
                      href={`https://wa.me/${r.phone.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="admin-accent inline-flex items-center gap-1 text-xs"
                    >
                      <MessageCircle className="size-3" /> WhatsApp
                    </a>
                  )}
                </td>
                <td className="px-4 py-3">
                  <p>{r.destination}</p>
                  <p className="admin-text-muted">
                    {[r.dates, r.travellers && `${r.travellers} pax`].filter(Boolean).join(" · ")}
                  </p>
                  <p className="admin-text-muted max-w-xs">{r.message}</p>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={r.status}
                    onChange={(e) => setStatus(r.id, e.target.value as Inq["status"])}
                    className="admin-input rounded-md border px-2 py-1"
                  >
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Closed</option>
                  </select>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="admin-text-muted px-4 py-8 text-center">
                  No enquiries yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
