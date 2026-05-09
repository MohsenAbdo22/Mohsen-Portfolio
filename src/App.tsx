import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-dark-bg">
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider mx-auto max-w-5xl" />
        <TechStack />
        <div className="section-divider mx-auto max-w-5xl" />
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
