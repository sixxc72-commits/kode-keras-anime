"use client";

import { motion } from "framer-motion";
import { BackgroundScene } from "./BackgroundScene";
import type { Ending } from "@/lib/types";

export function EndingScreen({
  ending,
  affection,
  onRestart,
}: {
  ending: Ending;
  affection: number;
  onRestart: () => void;
}) {
  return (
    <div className="absolute inset-0 z-40 flex flex-col items-center justify-center p-6 text-center">
      <BackgroundScene bg={ending.bg} />
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-xl rounded-3xl bg-black/70 border border-pink-400/40 backdrop-blur-md p-6 shadow-neon"
      >
        <div className="text-xs uppercase tracking-widest text-pink-200/70">
          ♥ Final Score: {affection}
        </div>
        <h2 className="mt-2 text-2xl sm:text-3xl font-black text-glow text-pink-100">
          {ending.title}
        </h2>
        <p className="mt-1 text-sm italic text-pink-200/80">{ending.tagline}</p>
        <div className="mt-5 space-y-2 text-sm sm:text-base text-pink-50 leading-relaxed text-left">
          {ending.lines.map((l, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + i * 0.25 }}
            >
              {l}
            </motion.p>
          ))}
        </div>
        <button
          onClick={onRestart}
          className="mt-6 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 px-6 py-3 font-bold text-white shadow-neon hover:opacity-90"
        >
          ↻ Restart Game
        </button>
      </motion.div>
    </div>
  );
}
