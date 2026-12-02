import { useSyncExternalStore } from 'react';

/* 解放 (kaihō, "release") mode: the game-style version of the portfolio.
   Visitors opt in from the navbar; the choice is remembered, and #kaiho in the URL opens it directly. */
const storageKey = 'kaiho';
const changeEvent = 'portfolio-kaiho-change';
let current;

function readSaved() {
  if (typeof window !== 'undefined' && window.location.hash === '#kaiho') return true;
  try { return localStorage.getItem(storageKey) === '1'; }
  catch { return false; }
}
function getSnapshot() { return current ??= readSaved(); }
function subscribe(callback) {
  const changed = (event) => {
    if (event.type === 'storage' && event.key !== storageKey) return;
    if (event.type === 'hashchange') {
      if (window.location.hash !== '#kaiho') return;
      current = true;
    }
    if (event.type === 'storage') current = readSaved();
    callback();
  };
  window.addEventListener(changeEvent, changed);
  window.addEventListener('storage', changed);
  window.addEventListener('hashchange', changed);
  return () => {
    window.removeEventListener(changeEvent, changed);
    window.removeEventListener('storage', changed);
    window.removeEventListener('hashchange', changed);
  };
}
export function setKaiho(on) {
  current = on;
  try { localStorage.setItem(storageKey, on ? '1' : '0'); } catch { /* Keep the choice for this visit only. */ }
  if (!on && window.location.hash === '#kaiho') {
    window.history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
  window.dispatchEvent(new Event(changeEvent));
}

export default function useKaiho() {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}
