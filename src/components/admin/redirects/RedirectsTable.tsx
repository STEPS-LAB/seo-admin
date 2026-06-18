"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Toggle } from "@/components/ui/Toggle";
import { Badge } from "@/components/ui/Badge";
import type { RedirectFormData } from "@/lib/types";

type RedirectRow = {
  id: string;
  sourceUrl: string;
  targetUrl: string;
  permanent: boolean;
};

type RedirectsTableProps = {
  redirects: RedirectRow[];
  onCreate: (data: RedirectFormData) => Promise<void>;
  onUpdate: (id: string, data: RedirectFormData) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

export function RedirectsTable({
  redirects,
  onCreate,
  onUpdate,
  onDelete,
}: RedirectsTableProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<RedirectFormData>({
    sourceUrl: "",
    targetUrl: "",
    permanent: true,
  });
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setForm({ sourceUrl: "", targetUrl: "", permanent: true });
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await onUpdate(editingId, form);
      } else {
        await onCreate(form);
      }
      resetForm();
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (redirect: RedirectRow) => {
    setEditingId(redirect.id);
    setForm({
      sourceUrl: redirect.sourceUrl,
      targetUrl: redirect.targetUrl,
      permanent: redirect.permanent,
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this redirect?")) return;
    await onDelete(id);
    if (editingId === id) resetForm();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Redirects Manager</h1>
        <p className="text-sm text-slate-500">
          Map old URLs to new destinations with 301 or 302 redirects
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <h2 className="text-sm font-semibold text-slate-900">
            {editingId ? "Edit Redirect" : "Add Redirect"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Source URL"
              value={form.sourceUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, sourceUrl: e.target.value }))
              }
              placeholder="/old-page"
              required
            />
            <Input
              label="Target URL"
              value={form.targetUrl}
              onChange={(e) =>
                setForm((prev) => ({ ...prev, targetUrl: e.target.value }))
              }
              placeholder="/new-page or https://..."
              required
            />
          </div>
          <Toggle
            label="Permanent redirect (301)"
            description="Turn off for temporary 302 redirect"
            checked={form.permanent}
            onChange={(permanent) => setForm((prev) => ({ ...prev, permanent }))}
          />
          <div className="flex gap-2">
            <Button type="submit" disabled={saving}>
              {editingId ? (
                "Update Redirect"
              ) : (
                <>
                  <Plus className="h-4 w-4" />
                  Add Redirect
                </>
              )}
            </Button>
            {editingId && (
              <Button type="button" variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Card padding="none" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80">
                <th className="px-4 py-3 font-medium text-slate-600">Source</th>
                <th className="px-4 py-3 font-medium text-slate-600">Target</th>
                <th className="px-4 py-3 font-medium text-slate-600">Type</th>
                <th className="px-4 py-3 text-right font-medium text-slate-600">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {redirects.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-slate-500">
                    No redirects configured yet.
                  </td>
                </tr>
              ) : (
                redirects.map((redirect) => (
                  <tr
                    key={redirect.id}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50"
                  >
                    <td className="px-4 py-3 font-mono text-slate-900">
                      {redirect.sourceUrl}
                    </td>
                    <td className="px-4 py-3 font-mono text-slate-600">
                      {redirect.targetUrl}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={redirect.permanent ? "success" : "warning"}>
                        {redirect.permanent ? "301" : "302"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => startEdit(redirect)}
                          aria-label="Edit redirect"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(redirect.id)}
                          aria-label="Delete redirect"
                        >
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
