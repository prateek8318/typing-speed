import { lazy, memo, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { RefreshCw, Share2, Trophy, CheckCircle2, XCircle } from 'lucide-react';
import { useTypingTest, type TestResult } from '../hooks/useTypingTest';
import type { Language } from '../data/paragraphs';
import { SITE_NAME, SITE_URL } from '../config/site';

const ResultChart = lazy(() => import('./ResultChart'));

export interface SpeedTarget {
  wpm: number;
  label: string;
}

interface TypingBoxProps {
  words: string[];
  duration: number;
  language: Language;
  /** used to store the personal best per test type */
  storageKey: string;
  target?: SpeedTarget;
  onRestart: () => void;
}

type WordState = 'pending' | 'active' | 'done';

const Caret = () => (
  <span className="absolute -left-[1px] top-[12%] w-[2px] h-[76%] bg-primary-500 caret-blink" aria-hidden="true" />
);

const Word = memo(function Word({ word, typed, state, hindi }: { word: string; typed: string; state: WordState; hindi: boolean }) {
  if (hindi) {
    let cls = 'text-[#646669]';
    if (state === 'done') cls = typed === word ? 'text-slate-300' : 'text-red-500 underline decoration-red-500/60';
    if (state === 'active') cls = word.startsWith(typed) ? 'text-primary-500 border-b-2 border-primary-500' : 'text-red-500 border-b-2 border-red-500';
    return <span className={`inline-block whitespace-nowrap ${cls}`}>{word}</span>;
  }

  const len = Math.max(word.length, state === 'pending' ? 0 : typed.length);
  const wrongDone = state === 'done' && typed !== word;
  const chars = [];
  for (let k = 0; k < len; k++) {
    let cls = 'text-[#646669]';
    let ch = word[k];
    if (k >= word.length) {
      ch = typed[k];
      cls = 'text-red-800';
    } else if (state !== 'pending' && k < typed.length) {
      cls = typed[k] === word[k] ? 'text-slate-300' : 'text-red-500';
    }
    chars.push(
      <span key={k} className={`relative ${cls}`}>
        {state === 'active' && k === typed.length && <Caret />}
        {ch}
      </span>
    );
  }
  return (
    <span className={`relative inline-block whitespace-nowrap ${wrongDone ? 'underline decoration-red-500/70 decoration-2 underline-offset-4' : ''}`}>
      {chars}
      {state === 'active' && typed.length >= len && (
        <span className="relative">
          <Caret />
        </span>
      )}
    </span>
  );
});

function speedLabel(wpm: number) {
  if (wpm < 20) return 'Beginner — keep practising daily.';
  if (wpm < 35) return 'Average — you are getting there!';
  if (wpm < 50) return 'Good — faster than most people.';
  if (wpm < 70) return 'Fast — professional typist level.';
  return 'Excellent — elite typing speed!';
}

function readBest(key: string): number {
  try {
    return Number(localStorage.getItem(`tsp-pb-${key}`)) || 0;
  } catch {
    return 0;
  }
}

function Results({ result, storageKey, target, language, onRestart }: { result: TestResult; storageKey: string; target?: SpeedTarget; language: Language; onRestart: () => void }) {
  const [best, setBest] = useState<{ prev: number; isNew: boolean }>({ prev: 0, isNew: false });
  const [shared, setShared] = useState(false);

  useEffect(() => {
    const prev = readBest(storageKey);
    const isNew = result.wpm > prev && result.wpm > 0;
    if (isNew) {
      try {
        localStorage.setItem(`tsp-pb-${storageKey}`, String(result.wpm));
      } catch {
        /* storage unavailable */
      }
    }
    setBest({ prev, isNew });
    // only once per result
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const share = async () => {
    const text = `I typed ${result.wpm} WPM with ${result.accuracy}% accuracy${language === 'hi' ? ' in Hindi' : ''} on ${SITE_NAME}! Can you beat me?`;
    const url = typeof window !== 'undefined' ? window.location.href : SITE_URL;
    try {
      if (navigator.share) await navigator.share({ title: SITE_NAME, text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShared(true);
      }
    } catch {
      /* cancelled */
    }
  };

  const stat = (label: string, value: string | number, title?: string) => (
    <div title={title}>
      <div className="text-slate-500 text-sm">{label}</div>
      <div className="text-2xl text-slate-300 font-bold">{value}</div>
    </div>
  );

  return (
    <div className="w-full fade-in" aria-live="polite">
      <div className="flex flex-col md:flex-row gap-8 mb-8">
        <div className="flex md:flex-col gap-8 md:gap-4 md:w-1/4">
          <div>
            <div className="text-slate-500 text-xl">wpm</div>
            <div className="text-6xl font-black text-primary-500">{result.wpm}</div>
          </div>
          <div>
            <div className="text-slate-500 text-xl">acc</div>
            <div className="text-6xl font-black text-primary-500">{result.accuracy}%</div>
          </div>
        </div>
        <div className="h-56 md:h-64 w-full md:w-3/4">
          <Suspense fallback={null}>
            <ResultChart data={result.history} />
          </Suspense>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">
        {stat('raw wpm', result.rawWpm, 'Gross speed including mistakes')}
        {stat('characters', `${result.correctChars}/${result.incorrectChars}/${result.extraChars}/${result.missedChars}`, 'correct / incorrect / extra / missed')}
        {stat('words', `${result.correctWords}/${result.wrongWords}`, 'correct / wrong words')}
        {stat('time', `${result.seconds}s`)}
      </div>

      <p className="text-slate-400 mb-3">{speedLabel(result.wpm)}</p>

      {best.isNew ? (
        <p className="flex items-center gap-2 text-primary-500 mb-3">
          <Trophy size={18} /> New personal best! {best.prev > 0 && <span className="text-slate-500">(previous: {best.prev} wpm)</span>}
        </p>
      ) : (
        best.prev > 0 && <p className="text-slate-500 mb-3">Your personal best: {best.prev} wpm</p>
      )}

      {target && (
        <p className={`flex items-center gap-2 mb-3 ${result.wpm >= target.wpm ? 'text-green-400' : 'text-red-400'}`}>
          {result.wpm >= target.wpm ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
          {result.wpm >= target.wpm
            ? `You meet the ${target.label} speed of ${target.wpm} WPM.`
            : `${target.wpm - result.wpm} WPM short of the ${target.label} speed (${target.wpm} WPM).`}
        </p>
      )}

      <div className="flex justify-center gap-4 mt-8">
        <button onClick={onRestart} className="flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors" title="Restart test (Tab)">
          <RefreshCw size={18} /> <span>Try again</span>
        </button>
        <button onClick={share} className="flex items-center gap-2 px-5 py-3 rounded-lg bg-slate-800 text-slate-300 hover:text-white transition-colors">
          <Share2 size={18} /> <span>{shared ? 'Copied!' : 'Share result'}</span>
        </button>
      </div>
    </div>
  );
}

const RENDER_AHEAD = 120;

export default function TypingBox({ words, duration, language, storageKey, target, onRestart }: TypingBoxProps) {
  const { typedWords, current, status, timeLeft, result, handleInput, handleBackspaceAtStart } = useTypingTest(duration, words);
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLSpanElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const hindi = language === 'hi';
  const activeIdx = typedWords.length;

  // Global shortcuts: Tab / Esc restart, any key focuses the test.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement as HTMLElement | null;
      const typingElsewhere =
        el !== inputRef.current && !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT' || el.isContentEditable);
      const ours = !typingElsewhere && !(el?.tagName === 'A' && e.key === 'Tab');
      if ((e.key === 'Tab' || e.key === 'Escape') && ours && status !== 'idle') {
        e.preventDefault();
        onRestart();
        return;
      }
      if (ours && status !== 'finished' && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, onRestart]);

  // Focus the test on load / restart so the user can type immediately.
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  // Keep the active word on the second visible line.
  useLayoutEffect(() => {
    const box = boxRef.current;
    const active = activeRef.current;
    if (!box || !active) return;
    const line = active.offsetHeight;
    box.scrollTop = Math.max(0, active.offsetTop - line);
  }, [activeIdx]);

  if (status === 'finished') {
    return <Results result={result} storageKey={storageKey} target={target} language={language} onRestart={onRestart} />;
  }

  const visible = words.slice(0, activeIdx + RENDER_AHEAD);
  const liveWpm = result.wpm;

  return (
    <div className="w-full relative">
      <div className="flex items-center gap-6 mb-4 h-8 text-2xl font-black text-primary-500">
        <span aria-label="time left">{duration >= 60 ? `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, '0')}` : timeLeft}</span>
        {status === 'running' && <span className="text-base font-normal text-slate-500">{liveWpm} wpm</span>}
      </div>

      <div
        className={`relative cursor-text transition-[filter,opacity] duration-200 ${isFocused || hindi ? '' : 'opacity-40 blur-[3px]'}`}
        onClick={() => inputRef.current?.focus()}
      >
        <div
          ref={boxRef}
          data-words
          className={`relative overflow-hidden select-none h-[7.8rem] ${hindi ? 'font-hindi text-2xl/[2.6rem] md:text-[1.7rem]/[2.6rem]' : 'font-mono text-xl/[2.6rem] md:text-2xl/[2.6rem]'}`}
          lang={language}
        >
          <div className="relative flex flex-wrap gap-x-[0.6em]">
            {visible.map((w, i) => {
              const state: WordState = i < activeIdx ? 'done' : i === activeIdx ? 'active' : 'pending';
              const typed = i < activeIdx ? typedWords[i] : i === activeIdx ? current : '';
              return i === activeIdx ? (
                <span key={i} ref={activeRef} className="inline-block">
                  <Word word={w} typed={typed} state={state} hindi={hindi} />
                </span>
              ) : (
                <Word key={i} word={w} typed={typed} state={state} hindi={hindi} />
              );
            })}
          </div>
        </div>
      </div>

      {!isFocused && !hindi && (
        <button
          type="button"
          className="absolute inset-0 top-12 flex items-center justify-center text-slate-300 text-lg"
          onClick={() => inputRef.current?.focus()}
        >
          <span className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-lg">
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            Click here or start typing
          </span>
        </button>
      )}

      <input
        ref={inputRef}
        type="text"
        aria-label="Type the text shown above"
        className={
          hindi
            ? 'mt-4 w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-xl font-hindi text-slate-200 focus:outline-none focus:border-primary-500'
            : 'absolute opacity-0 w-px h-px top-0 left-0 pointer-events-none'
        }
        placeholder={hindi ? 'यहाँ टाइप करें…' : undefined}
        value={current}
        onChange={(e) => handleInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Backspace' && handleBackspaceAtStart()) e.preventDefault();
        }}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        lang={language}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        data-gramm="false"
        data-gramm_editor="false"
        data-enable-grammarly="false"
      />

      <div className="mt-6 flex justify-center">
        <button onClick={onRestart} className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors" title="Restart test (Tab or Esc)">
          <RefreshCw size={18} />
          <span className="text-sm">
            restart <kbd className="px-1.5 py-0.5 bg-slate-800 rounded">tab</kbd> / <kbd className="px-1.5 py-0.5 bg-slate-800 rounded">esc</kbd>
          </span>
        </button>
      </div>
    </div>
  );
}
