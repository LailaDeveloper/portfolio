import { useState } from 'react';

const KEY = 'portfolio:introSeen';

export function useFirstVisit() {
  const [shouldPlay] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) !== '1';
    } catch {
      return true;
    }
  });

  const markSeen = () => {
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      // sessionStorage unavailable (private mode, etc.) — intro will just replay
    }
  };

  return { shouldPlay, markSeen };
}
