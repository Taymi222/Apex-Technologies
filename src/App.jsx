// import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layouts/Navbar';
import Home from './components/pages/Home';
import Service from './components/pages/ServicePage';
import About from './components/pages/About';
import ContactPage from './components/pages/ContactPage';
import FAQ from './components/sections/FAQ';

// function ScrollToHash() {
//   const { pathname, hash } = useLocation();

//   // useEffect(() => {
//   //   if (hash) {
//   //     const id = hash.replace('#', '');
//   //     const element = document.getElementById(id);
//   //     if (element) {
//   //       const timer = setTimeout(() => {
//   //         element.scrollIntoView({ behavior: 'smooth' });
//   //       }, 100);
//   //       return () => clearTimeout(timer);
//   //     }
//   //   } else {
//   //     window.scrollTo({ top: 0, behavior: 'smooth' });
//   //   }
//   // }, [pathname, hash]);

//   return null;
// }

export default function App() {
  return (
    <Router>
      {/* <ScrollToHash /> */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQ />} />
      </Routes>
    </Router>
  );
}