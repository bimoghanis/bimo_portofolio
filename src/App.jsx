import { lazy, Suspense, useState } from "react";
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
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] antialiased transition-colors duration-200">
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
