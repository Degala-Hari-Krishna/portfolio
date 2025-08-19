
// src/pages/Portfolio/Home.jsx
import Navbar from "../../components/Shared/Navbar";
import Hero from "../../components/Portfolio/Hero";
import About from "../../components/Portfolio/About";
import Skills from "../../components/Portfolio/Skills";
import Projects from "../../components/Portfolio/Projects";
import Certificates from "../../components/Portfolio/Certificates";
import Contact from "../../components/Portfolio/Contact";
import Footer from "../../components/Shared/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Certificates />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}