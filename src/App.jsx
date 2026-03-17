import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Slider from './components/Slider';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="main-layout">
        <Navbar />
        <Hero />
        <Slider />
        <Features />
        <Footer />
      </div>
    </Router>
  );
}

export default App;