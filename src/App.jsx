import React from 'react';
import './App.css';
import Header from './components//Header';
import Hero from './components//Hero';
import AboutUs from './components//AboutUs';
import HowWeWork from './components//HowWeWork';
import Testimonials from './components//Testimonials';
import Newsletter from './components//Newsletter';
import Footer from './components//Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <AboutUs />
      <HowWeWork />
      <Testimonials />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;