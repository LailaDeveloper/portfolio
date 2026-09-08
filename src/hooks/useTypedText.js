import { useEffect, useState } from 'react';

const phrases = [
  'Développeuse Java / Spring Boot',
  'Architecte REST API',
  'Curieuse de sécurité applicative',
  'Passionnée CI/CD & DevOps',
  'React & Angular Developer',
];

export function useTypedText() {
  const [text, setText] = useState('');

  useEffect(() => {
    let pi = 0, ci = 0, deleting = false;
    let timer;

    const tick = () => {
      const phrase = phrases[pi];
      if (!deleting) {
        setText(phrase.slice(0, ci + 1));
        ci++;
        if (ci === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
      } else {
        setText(phrase.slice(0, ci - 1));
        ci--;
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      timer = setTimeout(tick, deleting ? 50 : 80);
    };

    timer = setTimeout(tick, 80);
    return () => clearTimeout(timer);
  }, []);

  return text;
}
