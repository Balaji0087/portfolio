import ProgressBar from "./components/ProgressBar";
import TopBar from "./components/TopBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Works from "./components/Works";
import Contact from "./components/Contact";
import Dock from "./components/Dock";
import useReveal from "./hooks/useReveal";

export default function App() {
  useReveal();

  return (
    <>
      <ProgressBar />
      <TopBar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Works />
        <Contact />
      </main>
      <Dock />
    </>
  );
}
