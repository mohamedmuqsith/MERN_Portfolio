import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Resume from './components/Resume';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ChatBot from './components/ChatBot';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen bg-primary text-text">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/resume" element={<Resume />} />
            </Routes>
          </main>
          <Footer />
          <WhatsAppButton />
          <ChatBot />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
