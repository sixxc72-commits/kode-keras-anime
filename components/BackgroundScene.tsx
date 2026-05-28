"use client";

import { motion } from "framer-motion";
import type { Background } from "@/lib/types";

const bgStyles: Record<Background, { gradient: string; emoji: string; label: string }> = {
  classroom: { gradient: "from-amber-900/40 via-rose-900/30 to-purple-950", emoji: "🏫", label: "Kelas 2-B" },
  school:    { gradient: "from-pink-900/40 via-fuchsia-900/30 to-purple-950", emoji: "🌸", label: "SMA Hoshikawa" },
  cafe:      { gradient: "from-orange-900/40 via-rose-900/30 to-purple-950", emoji: "☕", label: "Kafe Sakura" },
  park:      { gradient: "from-emerald-900/40 via-teal-900/30 to-purple-950", emoji: "🌳", label: "Taman Kota" },
  festival:  { gradient: "from-fuchsia-900/50 via-pink-900/40 to-indigo-950", emoji: "🎆", label: "Festival Malam" },
  library:   { gradient: "from-amber-900/30 via-yellow-900/20 to-purple-950", emoji: "📚", label: "Perpustakaan" },
  rain:      { gradient: "from-slate-800/60 via-indigo-900/50 to-purple-950", emoji: "🌧️", label: "Hujan Sore" },
  night:     { gradient: "from-indigo-950 via-purple-950 to-black", emoji: "🌙", label: "Malam Sunyi" },
  hallway:   { gradient: "from-rose-900/30 via-purple-900/30 to-purple-950", emoji: "🚪", label: "Koridor Sekolah" },
};

export function BackgroundScene({ bg }: { bg: Background }) {
  const s = bgStyles[bg];
  return (
    <motion.div
      key={bg}
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className={`absolute inset-0 -z-10 bg-gradient-to-br ${s.gradient} bg-grid`}
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.08] text-[28rem] select-none">
        {s.emoji}
      </div>
      <div className="absolute top-3 left-3 text-xs uppercase tracking-widest text-pink-200/70">
        ◆ {s.label}
      </div>
    </motion.div>
  );
}
