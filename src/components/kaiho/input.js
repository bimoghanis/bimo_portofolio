import { useEffect, useRef } from "react";

/* A short vibration on supporting phones (most Android browsers; iOS ignores it). */
export function buzz(ms = 12) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* Not supported. */
  }
}

const press = (key) => window.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));

/* Gamepad support: D-pad or left stick moves, A confirms, B goes back, LB/RB jump between screens.
   Buttons are turned into the same key events the keyboard uses. `onUse` fires on the first input. */
export function useGamepad(onUse) {
  const onUseRef = useRef(onUse);
  useEffect(() => {
    onUseRef.current = onUse;
  }, [onUse]);

  useEffect(() => {
    if (!("getGamepads" in navigator)) return undefined;
    let frame = 0;
    let previous = {};
    let used = false;
    let stickHeld = 0;

    const poll = () => {
      const pad = [...navigator.getGamepads()].find(Boolean);
      if (pad) {
        const down = (index) => Boolean(pad.buttons[index]?.pressed);
        const edges = {
          up: down(12),
          down: down(13),
          left: down(14) || down(4),
          right: down(15) || down(5),
          a: down(0),
          b: down(1),
          start: down(9),
        };
        const stick = pad.axes[1] ?? 0;
        if (Math.abs(stick) > 0.6) {
          if (stickHeld === 0 || stickHeld > 18) press(stick > 0 ? "ArrowDown" : "ArrowUp");
          stickHeld += 1;
        } else {
          stickHeld = 0;
        }
        const map = { up: "ArrowUp", down: "ArrowDown", left: "PageUp", right: "PageDown", a: "Enter", b: "Escape", start: "Enter" };
        let any = Math.abs(stick) > 0.6;
        Object.entries(edges).forEach(([name, isDown]) => {
          if (isDown) any = true;
          if (isDown && !previous[name]) press(map[name]);
        });
        previous = edges;
        if (any && !used) {
          used = true;
          onUseRef.current?.();
        }
      }
      frame = requestAnimationFrame(poll);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(poll);
    };
    window.addEventListener("gamepadconnected", start);
    if ([...navigator.getGamepads()].some(Boolean)) start();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("gamepadconnected", start);
    };
  }, []);
}

/* Horizontal swipes on touch screens */
export function useSwipe(onLeft, onRight) {
  const handlers = useRef({ onLeft, onRight });
  useEffect(() => {
    handlers.current = { onLeft, onRight };
  }, [onLeft, onRight]);

  useEffect(() => {
    let x0 = 0;
    let y0 = 0;
    let tracking = false;
    const start = (event) => {
      const t = event.touches[0];
      x0 = t.clientX;
      y0 = t.clientY;
      tracking = true;
    };
    const end = (event) => {
      if (!tracking) return;
      tracking = false;
      const t = event.changedTouches[0];
      const dx = t.clientX - x0;
      const dy = t.clientY - y0;
      if (Math.abs(dx) > 70 && Math.abs(dy) < 50) {
        if (dx < 0) handlers.current.onLeft?.();
        else handlers.current.onRight?.();
      }
    };
    window.addEventListener("touchstart", start, { passive: true });
    window.addEventListener("touchend", end, { passive: true });
    return () => {
      window.removeEventListener("touchstart", start);
      window.removeEventListener("touchend", end);
    };
  }, []);
}
