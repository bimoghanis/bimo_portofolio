import { useEffect, useRef } from "react";
import PropTypes from "prop-types";

/* Drifting embers plus a short trail of sparks behind the cursor. Canvas, capped at 2x pixel ratio,
   paused while the tab is hidden, and off entirely for reduced motion. `boost` makes them surge (used by the hidden move). */
export default function Embers({ boost = false }) {
  const canvasRef = useRef(null);
  const boostRef = useRef(boost);

  useEffect(() => {
    boostRef.current = boost;
  }, [boost]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const g = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const small = window.matchMedia("(max-width: 1023px)").matches;
    const baseCount = small ? 18 : 42;
    let width = 0;
    let height = 0;
    let frame = 0;
    const particles = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ember = (x = Math.random() * width, y = height + 10, spark = false) => ({
      x,
      y,
      vx: (Math.random() - 0.5) * (spark ? 2.4 : 0.5),
      vy: spark ? (Math.random() - 0.7) * 2.2 : -(0.35 + Math.random() * 0.9),
      life: 0,
      max: spark ? 28 + Math.random() * 20 : 260 + Math.random() * 220,
      size: spark ? 1 + Math.random() * 1.6 : 1 + Math.random() * 2.4,
      hue: 18 + Math.random() * 22,
    });

    for (let i = 0; i < baseCount; i += 1) {
      const p = ember(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
      p.life = Math.random() * p.max;
      particles.push(p);
    }

    const tick = () => {
      g.clearRect(0, 0, width, height);
      g.globalCompositeOperation = "lighter";
      const target = boostRef.current ? baseCount * 4 : baseCount;
      let embers = 0;
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life += boostRef.current ? 1.8 : 1;
        p.x += p.vx + Math.sin((p.life + i) * 0.02) * 0.25;
        p.y += p.vy * (boostRef.current ? 2.6 : 1);
        const t = p.life / p.max;
        if (t >= 1 || p.y < -20) {
          particles.splice(i, 1);
          continue;
        }
        if (p.max > 100) embers += 1;
        const alpha = Math.sin(Math.PI * t) * 0.85;
        const r = p.size * (1 + (boostRef.current ? 0.6 : 0));
        const glow = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
        glow.addColorStop(0, `hsla(${p.hue}, 100%, 62%, ${alpha})`);
        glow.addColorStop(1, `hsla(${p.hue}, 100%, 50%, 0)`);
        g.fillStyle = glow;
        g.beginPath();
        g.arc(p.x, p.y, r * 4, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = embers; i < target; i += 1) particles.push(ember());
      frame = requestAnimationFrame(tick);
    };

    let lastSpark = 0;
    const onMove = (event) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastSpark < 24) return;
      lastSpark = now;
      for (let i = 0; i < 2; i += 1) particles.push(ember(event.clientX, event.clientY, true));
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(tick);
    };

    resize();
    frame = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="kh-embers" aria-hidden="true" />;
}

Embers.propTypes = { boost: PropTypes.bool };
