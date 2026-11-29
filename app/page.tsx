import { michroma } from "./fonts";
import Hero from "./sections/Hero";
import About from "./sections/About";
import NavBar from "./components/NavBar";
import Projects from "./sections/Projects";
import Connect from "./sections/Connect";
import Footer from "./components/Footer";
import Noise from "./components/Noise";

const Home = () => {
  return (
    <main className={`${michroma.className} relative`}>
      <Noise patternAlpha={9} refreshIntervalMs={95} />
      <NavBar />
      <Hero />
      <About />
      <Projects />
      <Connect />
      <Footer />
    </main>
  );
};

export default Home;
