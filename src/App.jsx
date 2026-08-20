import useLenis from "./hooks/useLenis";
import Preloader from "./components/Preloader";
import Nav from "./components/Nav";
import ScrollProgress from "./components/ScrollProgress";
import CursorFollower from "./components/CursorFollower";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Journey from "./components/Journey";
import Contact from "./components/Contact";

function App() {
  useLenis();

  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CursorFollower />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </>
  );
}

export default App;
