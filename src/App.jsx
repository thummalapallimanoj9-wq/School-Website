import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Facilities from './components/Facilities';
import Offerings from './components/Offerings';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Principal from './components/Principal';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ position: 'relative' }}>
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Facilities />
      <Offerings />
      <Blog />
      <Contact />
      <Principal />
      <Footer />
    </div>
  );
}

export default App;
