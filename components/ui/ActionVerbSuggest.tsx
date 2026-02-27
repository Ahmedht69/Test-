"use client";

import { suggestVerbs } from "@/lib/actionVerbs";

interface Props {
  value: string;
  onSelect: (verb: string) => void;
}

export default function ActionVerbSuggest({ value, onSelect }: Props) {
  const firstWord = value.trim().split(/\s+/)[0] ?? "";
  if (firstWord.length < 1 || value.includes(" ")) return null;

  const suggestions = suggestVerbs(firstWord, 5);
  if (suggestions.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1 ml-5">
      {suggestions.map((v) => (
        <button
          key={v}
          type="button"
          onClick={() => onSelect(v)}
          className="text-xs bg-blue-50 text-blue-600 border border-blue-200 rounded px-2 py-0.5 hover:bg-blue-100 transition-colors"
        >
          {v}
        </button>
      ))}
    </div>
  );
}
