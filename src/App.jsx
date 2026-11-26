import { lazy, Suspense, useEffect, useState } from "react";
import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certificate from "./components/Certificate";
import Footer from "./components/Footer";
import "./components/studio/studio.css";

const Studio = lazy(() => import("./components/studio/Studio"));

function App() {
  useTheme();
  // The professional portfolio is the only main view. The 3D studio is still reachable
  // through the explicit #studio URL.
  const [classic, setClassic] = useState(() => window.location.hash !== "#studio");

  // Torch: a soft light (and a faint dot grid) that follows the cursor across the whole page.
  useEffect(() => {
    if (!classic || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    const move = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--torch-x", `${event.clientX}px`);
        root.style.setProperty("--torch-y", `${event.clientY}px`);
        root.classList.add("torch-on");
      });
    };
    const leave = () => root.classList.remove("torch-on");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      root.classList.remove("torch-on");
    };
  }, [classic]);
  if (!classic) {
    return (
      <Suspense fallback={<div className="min-h-screen grid place-items-center bg-[var(--bg-main)] text-[var(--text-main)]">Opening the studio…</div>}>
        <Studio onClassic={() => {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
          setClassic(true);
        }} />
      </Suspense>
    );
  }
  return (
    <div className="min-h-screen text-[var(--text-main)] antialiased transition-colors duration-200">
      <div className="ambient" aria-hidden="true"><span /><span /><span /></div>
      <div className="grid-lines" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="torch" aria-hidden="true" />
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Certificate />
      </main>
      <Footer />
    </div>
  );
}

export default App;
