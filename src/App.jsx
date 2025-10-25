import React, { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Experience from './sections/Experience';
//import Education from './sections/Education'; // Add this import
import Contact from './sections/Contact';

export default function App() {
  // ...existing useEffect code...

  return (
    <>
      <Header />
      <main>
        <section id="home" aria-label="Home"><Hero /></section>
        <section id="about" aria-label="About"><About /></section>
        {/* <section id="education" aria-label="Education"><Education /></section> */}
        <section id="skills" aria-label="Skills"><Skills /></section>
        <section id="projects" aria-label="Projects"><Projects /></section>
        <section id="achievements" aria-label="Achievements"><Achievements /></section>
        <section id="experience" aria-label="Experience"><Experience /></section>
        <section id="contact" aria-label="Contact"><Contact /></section>
      </main>
      <Footer />
    </>
  );
}