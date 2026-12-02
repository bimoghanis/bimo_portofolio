import { useEffect, useState } from "react";
import PropTypes from "prop-types";

const glyphs = "解放任務武器庫資格連絡人物始動ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*/<>";

/* Text that "decodes": random glyphs settle into the real text from left to right.
   Screen readers get the real text right away; reduced motion shows it immediately. */
export default function Decode({ text, duration = 650 }) {
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return undefined;
    }
    const start = performance.now();
    let frame = 0;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const settled = Math.floor(progress * text.length);
      let out = text.slice(0, settled);
      for (let i = settled; i < text.length; i += 1) {
        out += text[i] === " " ? " " : glyphs[Math.floor(Math.random() * glyphs.length)];
      }
      setShown(out);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [text, duration]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{shown}</span>
    </>
  );
}

Decode.propTypes = { text: PropTypes.string.isRequired, duration: PropTypes.number };
