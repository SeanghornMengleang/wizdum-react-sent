import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./sections/Hero";
import Services from "./sections/Services";
import About from "./sections/About";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <title>Wizdumb | Intelligent Software Solutions</title>

      <Navbar />

      <main>
        <Hero />
        <Services />
        <About />
        <Pricing />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
