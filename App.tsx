import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Player from './Player';
import Search from './Search';
import Category from './Category';

function App() {
  // Anti-Sleep Mechanism for Render Free Tier
  useEffect(() => {
    const interval = setInterval(() => {
      // Pings the server every 14 minutes to prevent sleep (if using web service)
      fetch(window.location.href).catch(() => {});
    }, 14 * 60 * 1000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="antialiased text-white bg-[#141414] min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/category/:type" element={<Category />} />
          <Route path="/watch/:type/:id" element={<Player />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;