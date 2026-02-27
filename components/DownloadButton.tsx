"use client";

import { useMemo } from "react";
import { usePDF } from "@react-pdf/renderer";
import { Download } from "lucide-react";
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

export default function DownloadButton() {
  const cv = useCVStore((s) => s.cv);
  const doc = useMemo(() => getDocument(cv), [cv]);
  const fileName = `CV_${cv.identity.firstName || "Mon"}_${cv.identity.lastName || "CV"}.pdf`;
  const [instance] = usePDF({ document: doc });

  if (instance.loading) {
    return (
      <button
        disabled
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium opacity-60"
      >
        <Download size={15} />
        Génération…
      </button>
    );
  }

  return (
    <a
      href={instance.url ?? "#"}
      download={fileName}
      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
    >
      <Download size={15} />
      Télécharger PDF
    </a>
  );
}
