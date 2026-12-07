import { useState, useEffect, useCallback, useRef } from 'react';

export type TestStatus = 'idle' | 'running' | 'finished';

export interface WpmPoint {
  time: number;
  wpm: number;
  raw: number;
  errors: number;
}

export interface TestResult {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
  extraChars: number;
  missedChars: number;
  correctWords: number;
  wrongWords: number;
  seconds: number;
  history: WpmPoint[];
}

/** Count characters of committed + current words against the target. */
function countChars(words: string[], typedWords: string[], current: string) {
  let correct = 0; // chars in fully-correct words (+ the following space)
  let incorrect = 0;
  let extra = 0;
  let missed = 0;
  let typedTotal = 0;
  let correctWords = 0;
  let wrongWords = 0;

  typedWords.forEach((t, i) => {
    const w = words[i];
    typedTotal += t.length + 1;
    if (t === w) {
      correct += w.length + 1;
      correctWords++;
    } else {
      wrongWords++;
      for (let k = 0; k < Math.max(t.length, w.length); k++) {
        if (k >= t.length) missed++;
        else if (k >= w.length) extra++;
        else if (t[k] !== w[k]) incorrect++;
      }
    }
  });

  const w = words[typedWords.length] ?? '';
  typedTotal += current.length;
  for (let k = 0; k < current.length; k++) {
    if (k >= w.length) extra++;
    else if (current[k] === w[k]) correct++;
    else incorrect++;
  }
  return { correct, incorrect, extra, missed, typedTotal, correctWords, wrongWords };
}

export function useTypingTest(duration: number, words: string[]) {
  const [typedWords, setTypedWords] = useState<string[]>([]);
  const [current, setCurrent] = useState('');
  const [status, setStatus] = useState<TestStatus>('idle');
  const [elapsed, setElapsed] = useState(0); // ms
  const [history, setHistory] = useState<WpmPoint[]>([]);

  const startRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const keystrokes = useRef({ total: 0, errors: 0, errorsThisSecond: 0 });
  const stateRef = useRef({ typedWords, current, words });
  stateRef.current = { typedWords, current, words };

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const finish = useCallback(() => {
    stopTimer();
    setElapsed(Math.min(Date.now() - startRef.current, duration * 1000));
    setStatus('finished');
  }, [duration]);

  const tick = useCallback(() => {
    const ms = Date.now() - startRef.current;
    const sec = Math.floor(ms / 1000);
    setElapsed(ms);
    setHistory((prev) => {
      if (sec < 1 || (prev.length && prev[prev.length - 1].time >= sec)) return prev;
      const { typedWords: tw, current: c, words: w } = stateRef.current;
      const s = countChars(w, tw, c);
      const point = {
        time: sec,
        wpm: Math.round(s.correct / 5 / (sec / 60)),
        raw: Math.round(s.typedTotal / 5 / (sec / 60)),
        errors: keystrokes.current.errorsThisSecond,
      };
      keystrokes.current.errorsThisSecond = 0;
      return [...prev, point];
    });
    if (ms >= duration * 1000) finish();
  }, [duration, finish]);

  useEffect(() => stopTimer, []);

  const start = useCallback(() => {
    startRef.current = Date.now();
    setStatus('running');
    timerRef.current = setInterval(tick, 100);
  }, [tick]);

  const handleInput = useCallback(
    (value: string) => {
      if (status === 'finished') return;
      if (status === 'idle') {
        if (!value.trim()) return;
        start();
      }
      const idx = typedWords.length;
      const target = words[idx] ?? '';

      // space => commit word (ignore leading spaces)
      if (/\s$/.test(value)) {
        const word = value.trim();
        if (!word) return;
        const next = [...typedWords, word];
        keystrokes.current.total++;
        if (word !== target) {
          keystrokes.current.errors++;
          keystrokes.current.errorsThisSecond++;
        }
        setTypedWords(next);
        setCurrent('');
        if (next.length >= words.length) finish();
        return;
      }

      // count newly inserted characters
      if (value.length > current.length) {
        for (let k = current.length; k < value.length; k++) {
          keystrokes.current.total++;
          if (value[k] !== target[k]) {
            keystrokes.current.errors++;
            keystrokes.current.errorsThisSecond++;
          }
        }
      }
      setCurrent(value);

      // last word typed exactly => done
      if (idx === words.length - 1 && value === target) {
        setTypedWords([...typedWords, value]);
        setCurrent('');
        finish();
      }
    },
    [status, typedWords, current, words, start, finish]
  );

  /** Backspace on an empty word: go back to previous word if it was wrong. */
  const handleBackspaceAtStart = useCallback(() => {
    if (status !== 'running' || current !== '' || typedWords.length === 0) return false;
    const prevIdx = typedWords.length - 1;
    if (typedWords[prevIdx] === words[prevIdx]) return false;
    setCurrent(typedWords[prevIdx]);
    setTypedWords(typedWords.slice(0, -1));
    return true;
  }, [status, current, typedWords, words]);

  const reset = useCallback(() => {
    stopTimer();
    setTypedWords([]);
    setCurrent('');
    setStatus('idle');
    setElapsed(0);
    setHistory([]);
    keystrokes.current = { total: 0, errors: 0, errorsThisSecond: 0 };
  }, []);

  const seconds = Math.max(elapsed / 1000, 0.001);
  const timeLeft = Math.max(0, Math.ceil(duration - elapsed / 1000));
  const s = countChars(words, typedWords, current);
  const minutes = seconds / 60;
  const ks = keystrokes.current;

  const result: TestResult = {
    wpm: elapsed > 0 ? Math.round(s.correct / 5 / minutes) : 0,
    rawWpm: elapsed > 0 ? Math.round(s.typedTotal / 5 / minutes) : 0,
    accuracy: ks.total > 0 ? Math.round(((ks.total - ks.errors) / ks.total) * 100) : 100,
    correctChars: s.correct,
    incorrectChars: s.incorrect,
    extraChars: s.extra,
    missedChars: s.missed,
    correctWords: s.correctWords,
    wrongWords: s.wrongWords,
    seconds: Math.round(seconds),
    history,
  };

  return { typedWords, current, status, timeLeft, result, handleInput, handleBackspaceAtStart, reset };
}
