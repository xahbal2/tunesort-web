"use client";

import { useState } from "react";
import type { SongGroup } from "@/lib/types";
import SongTable from "./SongTable";

export default function GroupSection({ group }: { group: SongGroup }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-gray-800 bg-gray-900">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 text-left transition hover:bg-gray-800/50"
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-100">
            {group.name}
          </span>
          <span className="rounded-full bg-gray-800 px-2 py-0.5 text-xs text-gray-400">
            {group.count} songs
          </span>
        </div>
        <span className="text-gray-600">{open ? "\u25B2" : "\u25BC"}</span>
      </button>
      {open && (
        <div className="border-t border-gray-800 p-2">
          <SongTable songs={group.songs} showClassification />
        </div>
      )}
    </div>
  );
}
