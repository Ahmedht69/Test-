"use client";

import { useCVStore } from "@/lib/store";
import { Plus, Trash2 } from "lucide-react";
import type { Language } from "@/lib/types";

const inputCls =
  "border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

const PROFICIENCIES: Language["proficiency"][] = [
  "A1", "A2", "B1", "B2", "C1", "C2", "Native",
];

export default function LanguagesSection() {
  const { cv, addLanguage, updateLanguage, removeLanguage } = useCVStore();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Langues</h2>
        <button
          onClick={addLanguage}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Plus size={16} />
          Ajouter
        </button>
      </div>

      {cv.languages.length === 0 && (
        <p className="text-slate-400 text-sm text-center py-8">
          Aucune langue ajoutée.
        </p>
      )}

      <div className="space-y-2">
        {cv.languages.map((lang) => (
          <div key={lang.id} className="flex items-center gap-3">
            <input
              className={`${inputCls} flex-1`}
              value={lang.name}
              onChange={(e) => updateLanguage(lang.id, { name: e.target.value })}
              placeholder="Français, Anglais, Arabe…"
            />
            <select
              className={inputCls}
              value={lang.proficiency}
              onChange={(e) =>
                updateLanguage(lang.id, {
                  proficiency: e.target.value as Language["proficiency"],
                })
              }
            >
              {PROFICIENCIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <button
              onClick={() => removeLanguage(lang.id)}
              className="text-slate-300 hover:text-red-500 transition-colors"
            >
              <Trash2 size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
