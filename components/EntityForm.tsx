"use client";
import { useState } from "react";

export default function EntityForm<T extends Record<string, any>>({
  fields,
  onSubmit,
  submitText = "Create",
}: {
  fields: Array<{ name: string; label: string; type?: string; required?: boolean }>;
  onSubmit: (values: Record<string, any>) => Promise<unknown> | unknown;
  submitText?: string;
}) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  return (
    <form
      className="space-y-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setLoading(true);
        await onSubmit(values);
        setLoading(false);
        setValues({});
      }}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className="text-sm">
            <div className="mb-1 text-slate-700">{f.label}</div>
            <input
              className="w-full rounded border border-slate-300 px-2 py-1"
              type={f.type || "text"}
              required={f.required}
              value={values[f.name] ?? ""}
              onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
            />
          </label>
        ))}
      </div>
      <button
        disabled={loading}
        className="rounded bg-slate-900 px-4 py-2 text-white disabled:opacity-60"
      >
        {loading ? "Saving..." : submitText}
      </button>
    </form>
  );
}
