import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../data/content';

export type SpeechStatus = 'idle' | 'speaking' | 'paused';
export type SpeechSpeed = 0.8 | 1.0;

export function useSpeechReader(lang: Language) {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [speed, setSpeed] = useState<SpeechSpeed>(1.0);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [supported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );

  const stop = useCallback(() => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveLabel('');
  }, [supported]);

  const speak = useCallback(
    (text: string, label: string) => {
      if (!supported) return;
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const targetLang = lang === 'id' ? 'id-ID' : 'en-US';
      utterance.lang = targetLang;
      utterance.rate = speed;

      const voices = window.speechSynthesis.getVoices();
      const matchingVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(lang === 'id' ? 'id' : 'en')
      );
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }

      utterance.onstart = () => {
        setStatus('speaking');
        setActiveLabel(label);
      };
      utterance.onend = () => {
        setStatus('idle');
        setActiveLabel('');
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveLabel('');
      };

      setStatus('speaking');
      setActiveLabel(label);
      window.speechSynthesis.speak(utterance);
    },
    [lang, speed, supported]
  );

  const pause = useCallback(() => {
    if (!supported || status !== 'speaking') return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, [status, supported]);

  const resume = useCallback(() => {
    if (!supported || status !== 'paused') return;
    window.speechSynthesis.resume();
    setStatus('speaking');
  }, [status, supported]);

  useEffect(() => {
    stop();
  }, [lang, stop]);

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [supported]);

  return {
    supported,
    status,
    speed,
    setSpeed,
    activeLabel,
    speak,
    pause,
    resume,
    stop,
  };
}
