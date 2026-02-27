"use client";

import { useCVStore } from "@/lib/store";
import { Plus, Trash2 } from "lucide-react";
import type { Skill } from "@/lib/types";

const inputCls =
  "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

const LEVELS = [1, 2, 3, 4, 5] as const;

function LevelDots({
  level,
  onChange,
}: {
  level: Skill["level"];
  onChange: (l: Skill["level"]) => void;
}) {
  return (
    <div className="flex items-center gap-1">
      {LEVELS.map((l) => (
        <button
          key={l}
          onClick={() => onChange(l)}
          className={`w-4 h-4 rounded-full border-2 transition-colors ${
            l <= level
              ? "bg-blue-500 border-blue-500"
              : "bg-white border-slate-300 hover:border-blue-400"
          }`}
        />
      ))}
    </div>
  );
}

export default function SkillsSection() {
  const { cv, addSkill, updateSkill, removeSkill } = useCVStore();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Compétences</h2>
        <button
          onClick={addSkill}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Plus size={16} />
          Ajouter
        </button>
      </div>

      {cv.skills.length === 0 && (
        <p className="text-slate-400 text-sm text-center py-8">
          Aucune compétence ajoutée.
        </p>
      )}

      <div className="space-y-2">
        {cv.skills.map((sk) => (
          <div key={sk.id} className="flex items-center gap-3">
            <input
              className={`${inputCls} flex-1`}
              value={sk.name}
              onChange={(e) => updateSkill(sk.id, { name: e.target.value })}
              placeholder="React, TypeScript, Node.js…"
            />
            <LevelDots
              level={sk.level}
              onChange={(l) => updateSkill(sk.id, { level: l })}
            />
            <button
              onClick={() => removeSkill(sk.id)}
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
