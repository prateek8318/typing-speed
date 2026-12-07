import { useCallback, useEffect, useState } from 'react';
import { Timer, Layers, Type, Languages } from 'lucide-react';
import TypingBox, { type SpeedTarget } from './TypingBox';
import { generateWords, type Difficulty, type Language } from '../data/paragraphs';

interface TypingTestProps {
  /** unique id for personal-best storage */
  id: string;
  timeOptions?: number[];
  defaultTime?: number;
  defaultDifficulty?: Difficulty;
  showDifficulty?: boolean;
  languages?: Language[];
  defaultPunctuation?: boolean;
  showPunctuation?: boolean;
  /** pass/fail target per language */
  targets?: Partial<Record<Language, SpeedTarget>>;
}

const fmtTime = (s: number) => (s < 60 ? `${s}s` : `${s / 60} min`);

export default function TypingTest({
  id,
  timeOptions = [15, 30, 60, 120],
  defaultTime = 60,
  defaultDifficulty = 'medium',
  showDifficulty = true,
  languages = ['en'],
  defaultPunctuation = false,
  showPunctuation = true,
  targets,
}: TypingTestProps) {
  const [time, setTime] = useState(defaultTime);
  const [difficulty, setDifficulty] = useState<Difficulty>(defaultDifficulty);
  const [language, setLanguage] = useState<Language>(languages[0]);
  const [punctuation, setPunctuation] = useState(defaultPunctuation);
  // Words are generated on the client only (random), so SSR output stays stable.
  const [words, setWords] = useState<string[] | null>(null);
  const [round, setRound] = useState(0);

  const regenerate = useCallback(() => {
    // enough words for ~150 wpm
    const minWords = Math.max(60, Math.ceil((time / 60) * 150));
    setWords(generateWords({ language, difficulty, punctuation, minWords }));
    setRound((r) => r + 1);
  }, [time, language, difficulty, punctuation]);

  useEffect(() => {
    regenerate();
  }, [regenerate]);

  const btn = (active: boolean) =>
    `px-3 py-1.5 rounded-md transition-colors ${active ? 'text-primary-500' : 'text-slate-500 hover:text-slate-200'}`;

  return (
    <div className="w-full">
      <div className="flex justify-center flex-wrap items-center gap-x-3 gap-y-2 mb-8 bg-slate-800/60 rounded-xl px-3 py-2 text-sm font-semibold">
        {languages.length > 1 && (
          <>
            <div className="flex items-center" role="group" aria-label="Language">
              <Languages size={15} className="text-slate-500 mr-1" />
              {languages.map((l) => (
                <button key={l} onClick={() => setLanguage(l)} className={btn(language === l)} aria-pressed={language === l}>
                  {l === 'en' ? 'english' : 'हिंदी'}
                </button>
              ))}
            </div>
            <span className="w-px h-5 bg-slate-700" />
          </>
        )}

        {showPunctuation && language === 'en' && (
          <>
            <button onClick={() => setPunctuation((p) => !p)} className={`flex items-center gap-1 ${btn(punctuation)}`} aria-pressed={punctuation}>
              <Type size={15} /> punctuation
            </button>
            <span className="w-px h-5 bg-slate-700" />
          </>
        )}

        {showDifficulty && language === 'en' && (
          <>
            <div className="flex items-center" role="group" aria-label="Difficulty">
              <Layers size={15} className="text-slate-500 mr-1" />
              {(['easy', 'medium', 'hard'] as Difficulty[]).map((d) => (
                <button key={d} onClick={() => setDifficulty(d)} className={btn(difficulty === d)} aria-pressed={difficulty === d}>
                  {d}
                </button>
              ))}
            </div>
            <span className="w-px h-5 bg-slate-700" />
          </>
        )}

        <div className="flex items-center" role="group" aria-label="Test duration">
          <Timer size={15} className="text-slate-500 mr-1" />
          {timeOptions.map((t) => (
            <button key={t} onClick={() => setTime(t)} className={btn(time === t)} aria-pressed={time === t}>
              {fmtTime(t)}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[14rem]">
        {words ? (
          <TypingBox
            key={round}
            words={words}
            duration={time}
            language={language}
            storageKey={`${id}-${language}-${time}`}
            target={targets?.[language]}
            onRestart={regenerate}
          />
        ) : (
          <p className="text-slate-500 text-center pt-16">Loading typing test…</p>
        )}
      </div>
    </div>
  );
}
