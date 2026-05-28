"use client";

import { motion } from "framer-motion";

export function MainMenu({
  hasSave,
  onStart,
  onContinue,
  onCheat,
}: {
  hasSave: boolean;
  onStart: () => void;
  onContinue: () => void;
  onCheat: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-grid p-6 text-center"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-pink-200 text-xs uppercase tracking-[0.4em]"
      >
        Visual Novel · Romance · Tsundere
      </motion.div>
      <motion.h1
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="mt-2 text-4xl sm:text-6xl font-black text-glow bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300 bg-clip-text text-transparent"
      >
        Kode Keras Aika
      </motion.h1>
      <p className="mt-3 max-w-md text-sm text-pink-100/80">
        Ren si cowok pemalu bertemu Aika si tsundere. Pecahkan setiap kode keras-nya
        — atau salah paham seumur hidup.
      </p>

      <div className="mt-8 w-full max-w-xs space-y-3">
        <button
          onClick={onStart}
          className="w-full rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-500 py-3 font-bold text-white shadow-neon hover:opacity-90"
        >
          ▶ Mulai Cerita Baru
        </button>
        {hasSave && (
          <button
            onClick={onContinue}
            className="w-full rounded-xl border border-pink-300/50 bg-black/40 py-3 font-bold text-pink-100 hover:bg-pink-900/40"
          >
            ⤴ Lanjutkan
          </button>
        )}
        <button
          onClick={onCheat}
          className="w-full rounded-xl border border-purple-400/40 bg-black/40 py-2 text-sm text-pink-200 hover:bg-purple-900/40"
        >
          ✦ Hidden Cheat Console
        </button>
      </div>

      <div className="absolute bottom-4 text-[10px] uppercase tracking-widest text-pink-200/40">
        © Hoshikawa Studio · Dummy Data Edition
      </div>
    </motion.div>
  );
}
