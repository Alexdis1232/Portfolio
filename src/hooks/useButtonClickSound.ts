"use client";

import { useCallback } from "react";
import { playButtonClickSound, playNavSound } from "@/lib/buttonClickSound";

export function useButtonClickSound() {
  return useCallback(() => {
    playButtonClickSound();
  }, []);
}

/** Звук кнопок навигации: таббар и верхнее меню */
export function useNavSound() {
  return useCallback(() => {
    playNavSound();
  }, []);
}
