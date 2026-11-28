import { useLayoutEffect, useSyncExternalStore } from 'react';

let currentTheme;
const themeEvent = 'portfolio-theme-change';
function readSavedTheme() {
  try { return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; }
  catch { return 'light'; }
}
function getSnapshot() { return currentTheme ??= readSavedTheme(); }
function subscribe(callback) {
  const changed = event => {
    if (event.type === 'storage' && event.key !== 'theme') return;
    if (event.type === 'storage') currentTheme = readSavedTheme();
    callback();
  };
  window.addEventListener(themeEvent, changed);
  window.addEventListener('storage', changed);
  return () => {
    window.removeEventListener(themeEvent, changed);
    window.removeEventListener('storage', changed);
  };
}
function applyToggle() {
  currentTheme = getSnapshot() === 'dark' ? 'light' : 'dark';
  document.documentElement.classList.toggle('dark', currentTheme === 'dark');
  try { localStorage.setItem('theme', currentTheme); } catch { /* Keep the theme for this session. */ }
  window.dispatchEvent(new Event(themeEvent));
}

/* The new theme grows as a circle from the clicked button (View Transitions API).
   Browsers without it, or people who prefer reduced motion, get the plain switch. */
function toggleTheme(event) {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduceMotion) {
    applyToggle();
    return;
  }
  const x = event?.clientX ?? window.innerWidth - 40;
  const y = event?.clientY ?? 40;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(applyToggle);
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => { /* The switch already happened; only the animation was skipped. */ });
}

// Both portfolio modes use the same preference, including changes from another tab.
export default function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => 'light');
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);
  return { theme, toggleTheme };
}
