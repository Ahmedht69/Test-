"use client";

import { useCVStore } from "@/lib/store";
import { Plus, Trash2 } from "lucide-react";

const inputCls =
  "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function EducationSection() {
  const { cv, addEducation, updateEducation, removeEducation } = useCVStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Formation</h2>
        <button
          onClick={addEducation}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Plus size={16} />
          Ajouter
        </button>
      </div>

      {cv.education.length === 0 && (
        <p className="text-slate-400 text-sm text-center py-8">
          Aucune formation ajoutée.
        </p>
      )}

      {cv.education.map((edu, idx) => (
        <div
          key={edu.id}
          className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
              Formation {idx + 1}
            </span>
            <button
              onClick={() => removeEducation(edu.id)}
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={15} />
            </button>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500">Établissement</label>
            <input
              className={inputCls}
              value={edu.institution}
              onChange={(e) =>
                updateEducation(edu.id, { institution: e.target.value })
              }
              placeholder="École Polytechnique"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Diplôme</label>
              <input
                className={inputCls}
                value={edu.degree}
                onChange={(e) =>
                  updateEducation(edu.id, { degree: e.target.value })
                }
                placeholder="Master"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Spécialité</label>
              <input
                className={inputCls}
                value={edu.field}
                onChange={(e) =>
                  updateEducation(edu.id, { field: e.target.value })
                }
                placeholder="Informatique"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Début</label>
              <input
                className={inputCls}
                value={edu.startDate}
                onChange={(e) =>
                  updateEducation(edu.id, { startDate: e.target.value })
                }
                placeholder="2018"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Fin</label>
              <input
                className={inputCls}
                value={edu.endDate}
                onChange={(e) =>
                  updateEducation(edu.id, { endDate: e.target.value })
                }
                placeholder="2020"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Mention</label>
              <input
                className={inputCls}
                value={edu.gpa}
                onChange={(e) =>
                  updateEducation(edu.id, { gpa: e.target.value })
                }
                placeholder="Très bien"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
