import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import Home from './pages/Home';
import Shop from './pages/Shop';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#FFF5F7] text-[#5D4037] font-sans relative overflow-hidden">
        {/* Background texture & out-of-focus elements from the mockup */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden mix-blend-multiply opacity-50 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>
        
        {/* Blurry cream/white crochet flower coaster top-left */}
        <div className="absolute -top-10 -left-10 w-64 h-64 bg-[#F5F5DC] rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0 pointer-events-none"></div>
        
        {/* Two blurry balls of yarn (one pinkish-peach, one grey) top-right */}
        <div className="absolute -top-4 right-10 w-48 h-48 bg-[#FFB6C1] rounded-full mix-blend-multiply filter blur-3xl opacity-60 z-0 pointer-events-none"></div>
        <div className="absolute top-12 -right-8 w-40 h-40 bg-[#9CA3AF] rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0 pointer-events-none"></div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow pt-[72px] md:pt-[124px]">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
