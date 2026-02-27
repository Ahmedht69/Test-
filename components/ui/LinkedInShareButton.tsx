"use client";

import { useCVStore } from "@/lib/store";
import { Linkedin } from "lucide-react";

export default function LinkedInShareButton() {
  const cv = useCVStore((s) => s.cv);
  const { firstName, lastName, title } = cv.identity;

  const text = encodeURIComponent(
    `Je viens de créer mon CV avec CV Generator !\n${firstName} ${lastName}${title ? ` — ${title}` : ""}`
  );
  const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    "https://cv-generator.vercel.app"
  )}&summary=${text}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 bg-[#0077b5] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#005f91] transition-colors"
    >
      <Linkedin size={15} />
      Partager
    </a>
  );
}
