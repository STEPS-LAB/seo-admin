"use client";

import dynamic from "next/dynamic";
import { AlertCircle } from "lucide-react";
import { useMemo, useState } from "react";
import { validateJsonLd } from "@/lib/seo/validate";
import type { SeoFormData } from "@/lib/types";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 text-sm text-slate-500">
      Loading editor...
    </div>
  ),
});

type JsonLdEditorProps = {
  data: SeoFormData;
  onChange: (data: SeoFormData) => void;
};

export function JsonLdEditor({ data, onChange }: JsonLdEditorProps) {
  const serialized = useMemo(
    () => JSON.stringify(data.jsonLdSchemas, null, 2),
    [data.jsonLdSchemas],
  );
  const [editorValue, setEditorValue] = useState(serialized);
  const [error, setError] = useState<string | null>(null);

  const displayValue = editorValue === serialized ? serialized : editorValue;

  const handleChange = (value: string | undefined) => {
    const next = value ?? "";
    setEditorValue(next);
    const result = validateJsonLd(next);
    setError(result.error);
    if (result.valid && result.parsed) {
      onChange({ ...data, jsonLdSchemas: result.parsed });
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Custom JSON-LD Schema
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          Enter a JSON array of schema.org objects. Validated in real-time.
        </p>
      </div>
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
          <div>
            <p className="text-sm font-medium text-red-800">Invalid JSON</p>
            <p className="mt-0.5 text-xs text-red-600">{error}</p>
          </div>
        </div>
      )}
      <div className="overflow-hidden rounded-xl border border-slate-100">
        <MonacoEditor
          key={serialized}
          height="280px"
          defaultLanguage="json"
          defaultValue={serialized}
          value={displayValue}
          onChange={handleChange}
          theme="vs-light"
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 2,
            automaticLayout: true,
            padding: { top: 12, bottom: 12 },
          }}
        />
      </div>
    </div>
  );
}
