"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { FileText } from "lucide-react";
import FormStepper from "@/components/form/FormStepper";
import TemplateSelector from "@/components/ui/TemplateSelector";

// Loaded client-side only — react-pdf uses browser APIs
const PDFPreview = dynamic(() => import("@/components/preview/PDFPreview"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-slate-100 rounded-xl">
      <p className="text-slate-400 text-sm">Chargement de l&apos;aperçu…</p>
    </div>
  ),
});

const DownloadButton = dynamic(() => import("@/components/DownloadButton"), {
  ssr: false,
});

export default function EditorPage() {
  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Top bar */}
      <header className="bg-white border-b border-slate-200 px-6 h-14 flex items-center justify-between shrink-0 z-10">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-blue-600 text-lg"
        >
          <FileText size={20} />
          CV Generator
        </Link>
        <div className="flex items-center gap-3">
          <TemplateSelector />
          <DownloadButton />
        </div>
      </header>

      {/* Main split layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: form */}
        <div className="w-full md:w-1/2 overflow-y-auto border-r border-slate-200 bg-white">
          <FormStepper />
        </div>

        {/* Right: preview */}
        <div className="hidden md:flex w-1/2 bg-slate-100 p-4">
          <PDFPreview />
        </div>
      </div>
    </div>
  );
}
