import { useCallback, useEffect, useRef, useState } from 'react';
import type { Step } from '../step/Step';

const BASE_STEP_DELAY_MS = 600;

export function useStepPlayer() {
  const [steps, setSteps] = useState<Step[]>([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [completedAt, setCompletedAt] = useState<number | null>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stepsRef = useRef<Step[]>([]);
  const indexRef = useRef(-1);
  const speedRef = useRef(1);

  stepsRef.current = steps;
  indexRef.current = currentIndex;
  speedRef.current = speedMultiplier;

  const clearTimer = useCallback(() => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const scheduleNext = useCallback(() => {
    clearTimer();
    const delay = BASE_STEP_DELAY_MS / speedRef.current;
    timeoutRef.current = setTimeout(() => {
      const nextIndex = indexRef.current + 1;
      if (nextIndex >= stepsRef.current.length) {
        setIsPlaying(false);
        setCompletedAt(Date.now());
        return;
      }
      setCurrentIndex(nextIndex);
      if (nextIndex >= stepsRef.current.length - 1) {
        setIsPlaying(false);
        setCompletedAt(Date.now());
      } else {
        scheduleNext();
      }
    }, delay);
  }, [clearTimer]);

  const load = useCallback(
    (newSteps: Step[]) => {
      clearTimer();
      stepsRef.current = newSteps;
      indexRef.current = -1;
      setIsPlaying(false);
      setSteps(newSteps);
      setCurrentIndex(-1);
      setCompletedAt(null);
    },
    [clearTimer],
  );

  const play = useCallback(() => {
    if (stepsRef.current.length === 0) return;
    if (indexRef.current >= stepsRef.current.length - 1) return;
    setIsPlaying(true);
    scheduleNext();
  }, [scheduleNext]);

  const pause = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
  }, [clearTimer]);

  const stop = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
  }, [clearTimer]);

  const stepForward = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setCurrentIndex((idx) => {
      if (idx >= stepsRef.current.length - 1) return idx;
      const next = idx + 1;
      if (next === stepsRef.current.length - 1) {
        setCompletedAt(Date.now());
      }
      return next;
    });
  }, [clearTimer]);

  const stepBackward = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setCurrentIndex((idx) => Math.max(-1, idx - 1));
  }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setCurrentIndex(-1);
    setCompletedAt(null);
  }, [clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);

  const currentStep = currentIndex >= 0 && currentIndex < steps.length ? steps[currentIndex] : null;

  return {
    steps,
    currentIndex,
    currentStep,
    totalSteps: steps.length,
    isPlaying,
    speedMultiplier,
    setSpeedMultiplier,
    completedAt,
    load,
    play,
    pause,
    stop,
    stepForward,
    stepBackward,
    reset,
  };
}
