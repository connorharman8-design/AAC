import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { SentenceWord } from '../data/types';

interface SentenceContextValue {
  words: SentenceWord[];
  addWord: (word: SentenceWord) => void;
  removeWord: (id: string) => void;
  clearSentence: () => void;
  sentenceText: string;
}

const SentenceContext = createContext<SentenceContextValue | null>(null);

let wordCounter = 0;

export function SentenceProvider({ children }: { children: ReactNode }) {
  const [words, setWords] = useState<SentenceWord[]>([]);

  const addWord = useCallback((word: SentenceWord) => {
    wordCounter += 1;
    setWords((prev) => [...prev, { ...word, id: `${word.id}-${wordCounter}` }]);
  }, []);

  const removeWord = useCallback((id: string) => {
    setWords((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const clearSentence = useCallback(() => {
    setWords([]);
  }, []);

  const sentenceText = words.map((w) => w.label).join(' ');

  return (
    <SentenceContext.Provider value={{ words, addWord, removeWord, clearSentence, sentenceText }}>
      {children}
    </SentenceContext.Provider>
  );
}

export function useSentence(): SentenceContextValue {
  const ctx = useContext(SentenceContext);
  if (!ctx) throw new Error('useSentence must be used within SentenceProvider');
  return ctx;
}
