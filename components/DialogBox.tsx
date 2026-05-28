"use client";

import { motion } from "framer-motion";
import { useTypewriter } from "@/hooks/useTypewriter";
import type { Speaker } from "@/lib/types";

const speakerColor: Record<Speaker, string> = {
  Aika: "text-pink-300",
  Ren: "text-purple-300",
  Narator: "text-pink-100/70 italic",
};

export function DialogBox({
  who,
  text,
  onAdvance,
}: {
  who: Speaker;
  text: string;
  onAdvance: () => void;
}) {
  const { shown, done, skip } = useTypewriter(text, 22, true);

  return (
    <motion.div
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="absolute bottom-4 left-3 right-3 sm:left-8 sm:right-8 z-10"
    >
      <button
        type="button"
        onClick={() => (done ? onAdvance() : skip())}
        className="block w-full text-left rounded-2xl bg-black/70 border border-pink-400/40 shadow-neon backdrop-blur-md p-4 sm:p-6 active:scale-[0.99] transition"
      >
        <div className={`text-sm sm:text-base font-bold mb-2 ${speakerColor[who]} text-glow`}>
          {who === "Narator" ? "—" : who}
        </div>
        <p className="text-base sm:text-lg leading-relaxed text-pink-50 min-h-[3.5rem]">
          {shown}
          {!done && <span className="inline-block w-2 h-5 align-middle bg-pink-300 ml-1 animate-pulse" />}
        </p>
        <div className="mt-2 text-right text-xs text-pink-200/60">
          {done ? "Ketuk untuk lanjut ▸" : "Ketuk untuk skip ▸"}
        </div>
      </button>
    </motion.div>
  );
}
