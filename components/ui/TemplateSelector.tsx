"use client";

import { useCVStore } from "@/lib/store";
import type { TemplateId } from "@/lib/types";

const TEMPLATES: { id: TemplateId; label: string; color: string }[] = [
  { id: "minimalist", label: "Minimalist", color: "bg-slate-200" },
  { id: "creative", label: "Creative", color: "bg-blue-900" },
  { id: "executive", label: "Executive", color: "bg-sky-700" },
];

export default function TemplateSelector() {
  const { cv, setTemplate } = useCVStore();

  return (
    <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => setTemplate(t.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
            cv.template === t.id
              ? "bg-white shadow text-slate-800"
              : "text-slate-500 hover:text-slate-700"
          }`}
        >
          <span className={`w-3 h-3 rounded-sm ${t.color}`} />
          {t.label}
        </button>
      ))}
    </div>
  );
}
