"use client";

import { motion } from "framer-motion";

export function HUD({
  chapter,
  total,
  affection,
  soundOn,
  cheat,
  onToggleSound,
  onMenu,
  onCheat,
}: {
  chapter: { id: number; title: string };
  total: number;
  affection: number;
  soundOn: boolean;
  cheat: boolean;
  onToggleSound: () => void;
  onMenu: () => void;
  onCheat: () => void;
}) {
  const pct = Math.max(0, Math.min(100, ((affection + 20) / 80) * 100));
  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-3 flex items-center gap-2 text-xs">
      <button
        onClick={onMenu}
        className="rounded-md bg-black/60 border border-pink-400/40 px-2 py-1 hover:bg-pink-900/40"
      >
        ☰ Menu
      </button>
      <div className="flex-1 rounded-md bg-black/60 border border-purple-400/40 px-3 py-1">
        <div className="flex justify-between text-[10px] uppercase tracking-wider text-pink-200/70">
          <span>Ch.{chapter.id}/{total} · {chapter.title}</span>
          <span>♥ {cheat ? "∞" : affection}</span>
        </div>
        <div className="mt-1 h-1.5 rounded-full bg-purple-900/60 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-400 to-fuchsia-500 shadow-neon"
            animate={{ width: cheat ? "100%" : `${pct}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
      <button
        onClick={onToggleSound}
        className="rounded-md bg-black/60 border border-pink-400/40 px-2 py-1 hover:bg-pink-900/40"
        aria-label="Toggle sound"
      >
        {soundOn ? "🔊" : "🔇"}
      </button>
      <button
        onClick={onCheat}
        className="rounded-md bg-black/60 border border-pink-400/40 px-2 py-1 hover:bg-pink-900/40"
      >
        ✦
      </button>
    </div>
  );
}
