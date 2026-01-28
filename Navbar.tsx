import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchInput)}`);
      // Keep search open or close it? Netflix logic usually keeps it if user is on search page.
    }
  };

  const toggleSearch = (e: React.MouseEvent) => {
      e.preventDefault();
      // If visible and has text, act as submit button
      if (isSearchVisible && searchInput.trim()) {
          navigate(`/search?q=${encodeURIComponent(searchInput)}`);
      } else {
          // Otherwise toggle visibility
          setIsSearchVisible(!isSearchVisible);
          // Focus input if opening
          if (!isSearchVisible) {
              setTimeout(() => inputRef.current?.focus(), 100);
          }
      }
  };

  const navLinkClass = "cursor-pointer hover:text-white transition hover:font-medium";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? "bg-[#141414]/95 backdrop-blur-sm shadow-md" : "bg-gradient-to-b from-black/80 to-transparent"}`}>
      <div className="flex items-center justify-between px-4 md:px-10 py-4">
        {/* Left Side */}
        <div className="flex items-center gap-8">
            <h1 onClick={() => navigate('/')} className="text-[#e50914] text-2xl md:text-3xl font-bold cursor-pointer uppercase tracking-tighter shadow-lg">SEY0X</h1>
            <ul className="hidden md:flex gap-6 text-sm text-gray-300">
                <li onClick={() => navigate('/')} className={navLinkClass}>Accueil</li>
                <li onClick={() => navigate('/category/tv')} className={navLinkClass}>Séries</li>
                <li onClick={() => navigate('/category/movie')} className={navLinkClass}>Films</li>
                <li onClick={() => navigate('/category/new')} className={navLinkClass}>Nouveautés</li>
            </ul>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 text-white">
            <form onSubmit={handleSearch} className={`flex items-center border transition-all duration-300 ${isSearchVisible || searchInput ? 'border-white bg-black/50 px-2 py-1' : 'border-transparent bg-transparent px-0'} rounded-full`}>
                <button type="button" onClick={toggleSearch} className="focus:outline-none">
                    <Search className={`w-6 h-6 cursor-pointer hover:text-[#e50914] transition-colors ${isSearchVisible ? 'text-white' : 'text-white'}`} />
                </button>
                <input 
                    ref={inputRef}
                    type="text" 
                    placeholder="Titres, genres..." 
                    className={`bg-transparent outline-none text-sm text-white transition-all duration-300 ${isSearchVisible || searchInput ? 'w-32 md:w-60 ml-2' : 'w-0'}`}
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onBlur={() => {
                        // Close if empty and lost focus
                        if (!searchInput) setIsSearchVisible(false);
                    }}
                />
            </form>
            <Bell className="w-5 h-5 cursor-pointer hidden sm:block hover:text-gray-300" />
            <img 
                src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" 
                alt="Avatar" 
                className="w-8 h-8 rounded cursor-pointer"
            />
            
            <div className="md:hidden">
                {isMobileMenuOpen ? (
                     <X onClick={() => setIsMobileMenuOpen(false)} className="w-6 h-6 cursor-pointer" />
                ) : (
                    <Menu onClick={() => setIsMobileMenuOpen(true)} className="w-6 h-6 cursor-pointer" />
                )}
            </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
          <div className="md:hidden bg-[#141414] absolute top-16 left-0 w-full p-4 flex flex-col gap-4 text-white border-t border-gray-800 animate-in slide-in-from-top-5">
              <span onClick={() => {navigate('/'); setIsMobileMenuOpen(false)}} className="cursor-pointer hover:text-[#e50914]">Accueil</span>
              <span onClick={() => {navigate('/category/tv'); setIsMobileMenuOpen(false)}} className="cursor-pointer hover:text-[#e50914]">Séries</span>
              <span onClick={() => {navigate('/category/movie'); setIsMobileMenuOpen(false)}} className="cursor-pointer hover:text-[#e50914]">Films</span>
              <span onClick={() => {navigate('/category/new'); setIsMobileMenuOpen(false)}} className="cursor-pointer hover:text-[#e50914]">Nouveautés</span>
          </div>
      )}
    </nav>
  );
};

export default Navbar;