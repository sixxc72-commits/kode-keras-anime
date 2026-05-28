"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function CheatModal({
  open,
  onClose,
  onActivate,
  active,
}: {
  open: boolean;
  onClose: () => void;
  onActivate: () => void;
  active: boolean;
}) {
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (code.trim() === "Lenz12345") {
      onActivate();
      setMsg("✦ Cheat Activated — Destiny Route Unlocked ✦");
    } else {
      setMsg("Kode salah. Coba lagi.");
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-sm rounded-2xl bg-gradient-to-br from-purple-950 to-pink-950 border border-pink-400/50 p-6 shadow-neon ${
              active ? "glitch" : ""
            }`}
          >
            <h2 className="text-lg font-bold text-glow text-pink-200">
              ✦ Hidden Cheat Console ✦
            </h2>
            <p className="text-xs text-pink-200/70 mt-1">
              Masukkan kode rahasia untuk membuka destiny route.
            </p>
            <form onSubmit={submit} className="mt-4 space-y-3">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="ENTER CODE…"
                className="w-full rounded-md bg-black/60 border border-pink-400/50 px-3 py-2 text-pink-50 placeholder:text-pink-200/40 outline-none focus:border-pink-300"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 rounded-md bg-pink-500/80 hover:bg-pink-500 text-white font-bold py-2 shadow-neon"
                >
                  Activate
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md border border-pink-400/50 px-4 hover:bg-pink-900/40"
                >
                  Close
                </button>
              </div>
            </form>
            {msg && (
              <div className="mt-3 text-center text-sm text-pink-200 text-glow">{msg}</div>
            )}
            {active && (
              <ul className="mt-4 text-xs text-pink-100/90 space-y-1">
                <li>♥ Unlimited affection</li>
                <li>★ Perfect choice mode</li>
                <li>✦ Secret romantic scene unlocked</li>
                <li>⚡ Glitch aesthetic enabled</li>
              </ul>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
