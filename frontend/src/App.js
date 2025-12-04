import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Partners from './pages/Partners';
import Contact from './pages/Contact';
import About from './pages/About';
import Resources from './pages/Resources';
import News from './pages/News';
import SolutionPage from './pages/SolutionPage';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about/company" element={<About />} />
          <Route path="/about/leadership" element={<About />} />
          <Route path="/about/ethics" element={<About />} />
          <Route path="/about/careers" element={<About />} />
          <Route path="/insights/resources" element={<Resources />} />
          <Route path="/insights/news" element={<News />} />
          <Route path="/insights/events" element={<News />} />
          <Route path="/solutions/:slug" element={<SolutionPage />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;