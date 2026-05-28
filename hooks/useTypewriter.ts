"use client";

import { useEffect, useRef, useState } from "react";

export function useTypewriter(text: string, speed = 22, enabled = true) {
  const [shown, setShown] = useState("");
  const [done, setDone] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setShown("");
    setDone(false);
    if (!enabled) {
      setShown(text);
      setDone(true);
      return;
    }
    let i = 0;
    timerRef.current = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setDone(true);
      }
    }, speed);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [text, speed, enabled]);

  const skip = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setShown(text);
    setDone(true);
  };

  return { shown, done, skip };
}
