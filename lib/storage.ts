import type { SaveData } from "./types";

const KEY = "kode-keras-aika-save-v1";

export const defaultSave: SaveData = {
  chapterIndex: 0,
  nodeIndex: 0,
  affection: 0,
  flags: {},
  cheat: false,
  soundOn: true,
};

export function loadSave(): SaveData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SaveData;
    return { ...defaultSave, ...parsed, flags: parsed.flags ?? {} };
  } catch {
    return null;
  }
}

export function saveGame(data: SaveData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* ignore quota */
  }
}

export function clearSave(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
}
