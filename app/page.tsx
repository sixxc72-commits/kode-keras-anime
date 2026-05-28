"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BackgroundScene } from "@/components/BackgroundScene";
import { CharacterSprite } from "@/components/CharacterSprite";
import { DialogBox } from "@/components/DialogBox";
import { ChoiceList } from "@/components/ChoiceList";
import { HUD } from "@/components/HUD";
import { MainMenu } from "@/components/MainMenu";
import { CheatModal } from "@/components/CheatModal";
import { EndingScreen } from "@/components/EndingScreen";
import { chapters, determineEnding } from "@/lib/story";
import { clearSave, defaultSave, loadSave, saveGame } from "@/lib/storage";
import type { ChoiceOption, Ending, SaveData } from "@/lib/types";

type Screen = "menu" | "game" | "ending";

export default function GamePage() {
  const [mounted, setMounted] = useState(false);
  const [hasSave, setHasSave] = useState(false);
  const [screen, setScreen] = useState<Screen>("menu");
  const [state, setState] = useState<SaveData>(defaultSave);
  const [ending, setEnding] = useState<Ending | null>(null);
  const [cheatOpen, setCheatOpen] = useState(false);
  const beepRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    setMounted(true);
    setHasSave(loadSave() !== null);
  }, []);

  // Auto-save whenever state changes during gameplay
  useEffect(() => {
    if (screen === "game") saveGame(state);
  }, [state, screen]);

  const playBeep = useCallback(() => {
    if (!state.soundOn) return;
    try {
      if (!beepRef.current) {
        const Ctx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        beepRef.current = new Ctx();
      }
      const ctx = beepRef.current;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 660;
      o.type = "sine";
      g.gain.value = 0.04;
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.06);
    } catch {
      /* ignore */
    }
  }, [state.soundOn]);

  const currentChapter = chapters[state.chapterIndex];
  const currentNode = currentChapter?.nodes[state.nodeIndex];

  const finishGame = useCallback((s: SaveData) => {
    const e = determineEnding(s.affection, s.flags, s.cheat);
    setEnding(e);
    setScreen("ending");
    clearSave();
    setHasSave(false);
  }, []);

  const advance = useCallback(() => {
    playBeep();
    setState((prev) => {
      const ch = chapters[prev.chapterIndex];
      if (!ch) return prev;
      const nextNodeIndex = prev.nodeIndex + 1;
      if (nextNodeIndex < ch.nodes.length) {
        return { ...prev, nodeIndex: nextNodeIndex };
      }
      // chapter done
      const nextChapter = prev.chapterIndex + 1;
      if (nextChapter < chapters.length) {
        return { ...prev, chapterIndex: nextChapter, nodeIndex: 0 };
      }
      // game finished
      const finalState = { ...prev };
      // schedule ending after state set
      queueMicrotask(() => finishGame(finalState));
      return prev;
    });
  }, [finishGame, playBeep]);

  const pickChoice = useCallback(
    (opt: ChoiceOption) => {
      playBeep();
      setState((prev) => {
        const cheatBonus = prev.cheat ? 10 : 0;
        const next: SaveData = {
          ...prev,
          affection: prev.affection + opt.affection + cheatBonus,
          flags: opt.flag
            ? { ...prev.flags, [opt.flag]: (prev.flags[opt.flag] ?? 0) + 1 }
            : prev.flags,
        };
        return next;
      });
      // advance past the choice node
      advance();
    },
    [advance, playBeep]
  );

  const handleStart = useCallback(() => {
    const fresh: SaveData = { ...defaultSave, cheat: state.cheat, soundOn: state.soundOn };
    setState(fresh);
    saveGame(fresh);
    setHasSave(true);
    setScreen("game");
  }, [state.cheat, state.soundOn]);

  const handleContinue = useCallback(() => {
    const s = loadSave();
    if (s) {
      setState(s);
      setScreen("game");
    } else {
      handleStart();
    }
  }, [handleStart]);

  const handleRestart = useCallback(() => {
    clearSave();
    setHasSave(false);
    setEnding(null);
    setState({ ...defaultSave, cheat: state.cheat, soundOn: state.soundOn });
    setScreen("menu");
  }, [state.cheat, state.soundOn]);

  const handleMenu = useCallback(() => {
    saveGame(state);
    setHasSave(true);
    setScreen("menu");
  }, [state]);

  const handleActivateCheat = useCallback(() => {
    setState((p) => ({ ...p, cheat: true, affection: p.affection + 999 }));
  }, []);

  const toggleSound = useCallback(
    () => setState((p) => ({ ...p, soundOn: !p.soundOn })),
    []
  );

  const perfect = state.cheat;

  const view = useMemo(() => {
    if (!mounted) return null;
    if (screen === "menu") {
      return (
        <MainMenu
          hasSave={hasSave}
          onStart={handleStart}
          onContinue={handleContinue}
          onCheat={() => setCheatOpen(true)}
        />
      );
    }
    if (screen === "ending" && ending) {
      return (
        <EndingScreen
          ending={ending}
          affection={state.affection}
          onRestart={handleRestart}
        />
      );
    }
    if (screen === "game" && currentChapter && currentNode) {
      return (
        <>
          <BackgroundScene
            bg={currentNode.kind === "line" ? currentNode.bg : "festival"}
          />
          {currentNode.kind === "line" && (
            <CharacterSprite who={currentNode.who} emotion={currentNode.emotion} />
          )}
          <HUD
            chapter={currentChapter}
            total={chapters.length}
            affection={state.affection}
            soundOn={state.soundOn}
            cheat={state.cheat}
            onToggleSound={toggleSound}
            onMenu={handleMenu}
            onCheat={() => setCheatOpen(true)}
          />
          <AnimatePresence mode="wait">
            {currentNode.kind === "line" ? (
              <DialogBox
                key={`l-${state.chapterIndex}-${state.nodeIndex}`}
                who={currentNode.who}
                text={currentNode.text}
                onAdvance={advance}
              />
            ) : (
              <ChoiceList
                key={`c-${state.chapterIndex}-${state.nodeIndex}`}
                prompt={currentNode.prompt}
                options={currentNode.options}
                onPick={pickChoice}
                perfect={perfect}
              />
            )}
          </AnimatePresence>
        </>
      );
    }
    return null;
  }, [
    mounted,
    screen,
    hasSave,
    ending,
    currentChapter,
    currentNode,
    state,
    perfect,
    handleStart,
    handleContinue,
    handleRestart,
    handleMenu,
    toggleSound,
    advance,
    pickChoice,
  ]);

  return (
    <main
      className={`relative mx-auto h-dvh w-full max-w-3xl overflow-hidden ${
        state.cheat && screen === "game" ? "glitch" : ""
      }`}
    >
      {view}
      <CheatModal
        open={cheatOpen}
        onClose={() => setCheatOpen(false)}
        onActivate={handleActivateCheat}
        active={state.cheat}
      />
    </main>
  );
}
