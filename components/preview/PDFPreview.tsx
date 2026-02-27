"use client";

import { useMemo } from "react";
import { BlobProvider } from "@react-pdf/renderer";
import { useCVStore } from "@/lib/store";
import MinimalistTemplate from "@/components/templates/MinimalistTemplate";
import CreativeTemplate from "@/components/templates/CreativeTemplate";
import ExecutiveTemplate from "@/components/templates/ExecutiveTemplate";
import type { CVData } from "@/lib/types";

function getDocument(cv: CVData) {
  switch (cv.template) {
    case "creative":
      return <CreativeTemplate cv={cv} />;
    case "executive":
      return <ExecutiveTemplate cv={cv} />;
    default:
      return <MinimalistTemplate cv={cv} />;
  }
}

export default function PDFPreview() {
  const cv = useCVStore((s) => s.cv);
  const doc = useMemo(() => getDocument(cv), [cv]);

  return (
    <BlobProvider document={doc}>
      {({ url, loading, error }) => {
        if (loading)
          return (
            <div className="flex-1 flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-slate-400 text-sm">Génération du PDF…</p>
              </div>
            </div>
          );
        if (error)
          return (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-red-400 text-sm">Erreur lors du rendu PDF.</p>
            </div>
          );
        return (
          <iframe
            src={url ?? ""}
            className="flex-1 w-full h-full rounded-xl border border-slate-200 shadow-md"
            title="Aperçu CV"
          />
        );
      }}
    </BlobProvider>
  );
}
