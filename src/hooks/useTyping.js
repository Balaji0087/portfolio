import { useEffect, useState } from "react";
import { prefersReducedMotion } from "./motion";

// Typing effect: deletes the current word, then types the next one
export default function useTyping(words) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let index = 0;
    let count = words[0].length;
    let deleting = true;
    let timer = setTimeout(tick, 2200);

    function tick() {
      const word = words[index];
      let delay;
      if (deleting) {
        count--;
        setText(word.slice(0, count));
        if (count === 0) {
          deleting = false;
          index = (index + 1) % words.length;
        }
        delay = deleting ? 40 : 80;
      } else {
        count++;
        setText(word.slice(0, count));
        if (count === word.length) deleting = true;
        delay = deleting ? 1800 : 80;
      }
      timer = setTimeout(tick, delay);
    }

    return () => clearTimeout(timer);
  }, [words]);

  return text;
}
