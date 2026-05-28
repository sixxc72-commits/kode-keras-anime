"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { Emotion, Speaker } from "@/lib/types";

const emotionFace: Record<Emotion, string> = {
  neutral: "( ・ω・)",
  blush: "(/ω＼*)",
  angry: "(╬ Ò ‸ Ó)",
  shy: "( ´•̥̥̥ω•̥̥̥` )",
  happy: "(◕‿◕✿)",
  sad: "(；ω；)",
};

const emotionColor: Record<Emotion, string> = {
  neutral: "from-pink-400/30 to-purple-500/30",
  blush: "from-pink-400/60 to-rose-400/60",
  angry: "from-red-500/50 to-pink-500/50",
  shy: "from-purple-400/40 to-fuchsia-400/40",
  happy: "from-yellow-300/40 to-pink-400/50",
  sad: "from-blue-400/40 to-indigo-500/40",
};

export function CharacterSprite({
  who,
  emotion,
}: {
  who: Speaker;
  emotion: Emotion;
}) {
  if (who === "Narator") return null;
  const isAika = who === "Aika";
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${who}-${emotion}`}
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.95 }}
        transition={{ duration: 0.35 }}
        className={`absolute bottom-[34%] sm:bottom-[30%] ${
          isAika ? "right-4 sm:right-16" : "left-4 sm:left-16"
        } z-0`}
      >
        <div
          className={`relative h-44 w-32 sm:h-72 sm:w-52 rounded-3xl bg-gradient-to-b ${emotionColor[emotion]} backdrop-blur-sm border border-white/10 shadow-neon flex flex-col items-center justify-end p-3`}
        >
          <div className="text-3xl sm:text-5xl mb-2">{emotionFace[emotion]}</div>
          <div className="text-xs sm:text-sm font-bold tracking-wider text-pink-50">
            {isAika ? "AIKA" : "REN"}
          </div>
          <div className="text-[10px] uppercase text-pink-200/70">{emotion}</div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
