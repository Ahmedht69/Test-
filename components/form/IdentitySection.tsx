"use client";

import { useCVStore } from "@/lib/store";

const Field = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
      {label}
    </label>
    {children}
  </div>
);

const inputCls =
  "w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

export default function IdentitySection() {
  const { cv, updateIdentity } = useCVStore();
  const id = cv.identity;

  return (
    <div className="space-y-5">
      <h2 className="text-lg font-semibold text-slate-800">Identité</h2>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Prénom">
          <input
            className={inputCls}
            value={id.firstName}
            onChange={(e) => updateIdentity({ firstName: e.target.value })}
            placeholder="Jean"
            spellCheck
          />
        </Field>
        <Field label="Nom">
          <input
            className={inputCls}
            value={id.lastName}
            onChange={(e) => updateIdentity({ lastName: e.target.value })}
            placeholder="Dupont"
            spellCheck
          />
        </Field>
      </div>

      <Field label="Titre / Poste visé">
        <input
          className={inputCls}
          value={id.title}
          onChange={(e) => updateIdentity({ title: e.target.value })}
          placeholder="Développeur Full-Stack Senior"
          spellCheck
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Email">
          <input
            className={inputCls}
            type="email"
            value={id.email}
            onChange={(e) => updateIdentity({ email: e.target.value })}
            placeholder="jean@example.com"
          />
        </Field>
        <Field label="Téléphone">
          <input
            className={inputCls}
            value={id.phone}
            onChange={(e) => updateIdentity({ phone: e.target.value })}
            placeholder="+33 6 12 34 56 78"
          />
        </Field>
      </div>

      <Field label="Localisation">
        <input
          className={inputCls}
          value={id.location}
          onChange={(e) => updateIdentity({ location: e.target.value })}
          placeholder="Paris, France"
        />
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Site web">
          <input
            className={inputCls}
            value={id.website}
            onChange={(e) => updateIdentity({ website: e.target.value })}
            placeholder="portfolio.com"
          />
        </Field>
        <Field label="LinkedIn">
          <input
            className={inputCls}
            value={id.linkedin}
            onChange={(e) => updateIdentity({ linkedin: e.target.value })}
            placeholder="linkedin.com/in/jean"
          />
        </Field>
      </div>

      <Field label="Résumé professionnel">
        <textarea
          className={`${inputCls} resize-none`}
          rows={4}
          value={id.summary}
          onChange={(e) => updateIdentity({ summary: e.target.value })}
          placeholder="Développeur passionné avec 5 ans d'expérience en React et Node.js…"
          spellCheck
        />
      </Field>
    </div>
  );
}
