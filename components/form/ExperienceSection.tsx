"use client";

import { useCVStore } from "@/lib/store";
import ActionVerbSuggest from "@/components/ui/ActionVerbSuggest";
import { Plus, Trash2, PlusCircle, XCircle } from "lucide-react";

const inputCls =
  "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function ExperienceSection() {
  const {
    cv,
    addExperience,
    updateExperience,
    removeExperience,
    updateExperienceBullet,
    addExperienceBullet,
    removeExperienceBullet,
  } = useCVStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Expériences</h2>
        <button
          onClick={addExperience}
          className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors"
        >
          <Plus size={16} />
          Ajouter
        </button>
      </div>

      {cv.experiences.length === 0 && (
        <p className="text-slate-400 text-sm text-center py-8">
          Aucune expérience ajoutée.
        </p>
      )}

      {cv.experiences.map((exp, expIdx) => (
        <div
          key={exp.id}
          className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
              Expérience {expIdx + 1}
            </span>
            <button
              onClick={() => removeExperience(exp.id)}
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={15} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Entreprise</label>
              <input
                className={inputCls}
                value={exp.company}
                onChange={(e) =>
                  updateExperience(exp.id, { company: e.target.value })
                }
                placeholder="Acme Corp"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Poste</label>
              <input
                className={inputCls}
                value={exp.role}
                onChange={(e) =>
                  updateExperience(exp.id, { role: e.target.value })
                }
                placeholder="Lead Developer"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Début</label>
              <input
                className={inputCls}
                value={exp.startDate}
                onChange={(e) =>
                  updateExperience(exp.id, { startDate: e.target.value })
                }
                placeholder="Jan 2022"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Fin</label>
              <input
                className={inputCls}
                value={exp.endDate}
                onChange={(e) =>
                  updateExperience(exp.id, { endDate: e.target.value })
                }
                placeholder="Présent"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-slate-500">Lieu</label>
              <input
                className={inputCls}
                value={exp.location}
                onChange={(e) =>
                  updateExperience(exp.id, { location: e.target.value })
                }
                placeholder="Paris"
              />
            </div>
          </div>

          {/* Bullet points */}
          <div className="space-y-2">
            <label className="text-xs text-slate-500">Points clés</label>
            {exp.bullets.map((bullet, bIdx) => (
              <div key={bIdx} className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 text-sm">•</span>
                  <input
                    className={`${inputCls} flex-1`}
                    value={bullet}
                    onChange={(e) =>
                      updateExperienceBullet(exp.id, bIdx, e.target.value)
                    }
                    placeholder="Développé une feature qui a augmenté les conversions de 30%"
                    spellCheck
                  />
                  <button
                    onClick={() => removeExperienceBullet(exp.id, bIdx)}
                    className="text-slate-300 hover:text-red-400 transition-colors"
                  >
                    <XCircle size={15} />
                  </button>
                </div>
                <ActionVerbSuggest
                  value={bullet}
                  onSelect={(verb) =>
                    updateExperienceBullet(exp.id, bIdx, verb + " ")
                  }
                />
              </div>
            ))}
            <button
              onClick={() => addExperienceBullet(exp.id)}
              className="flex items-center gap-1 text-xs text-blue-500 hover:text-blue-700 transition-colors mt-1"
            >
              <PlusCircle size={13} />
              Ajouter un point
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
