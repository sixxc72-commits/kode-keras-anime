"use client";

import { motion } from "framer-motion";
import type { ChoiceOption } from "@/lib/types";

export function ChoiceList({
  prompt,
  options,
  onPick,
  perfect,
}: {
  prompt?: string;
  options: ChoiceOption[];
  onPick: (opt: ChoiceOption, index: number) => void;
  perfect: boolean;
}) {
  const bestIndex = options.reduce(
    (best, opt, i) => (opt.affection > options[best].affection ? i : best),
    0
  );
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute bottom-4 left-3 right-3 sm:left-8 sm:right-8 z-20 space-y-2"
    >
      {prompt && (
        <div className="text-center text-xs sm:text-sm uppercase tracking-widest text-pink-200/80 mb-2">
          ✦ {prompt} ✦
        </div>
      )}
      {options.map((opt, i) => {
        const highlight = perfect && i === bestIndex;
        return (
          <motion.button
            key={i}
            type="button"
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            onClick={() => onPick(opt, i)}
            className={`w-full text-left rounded-xl px-4 py-3 border backdrop-blur-md transition shadow-neon ${
              highlight
                ? "bg-pink-500/30 border-pink-300 text-white animate-pulse"
                : "bg-black/60 border-purple-400/40 text-pink-50 hover:bg-purple-900/40"
            }`}
          >
            <span className="text-sm sm:text-base">{opt.text}</span>
            {highlight && (
              <span className="ml-2 text-[10px] uppercase text-pink-200">★ best</span>
            )}
          </motion.button>
        );
      })}
    </motion.div>
  );
}
