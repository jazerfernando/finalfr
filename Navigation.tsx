import { useState, useEffect } from 'react';
import { Menu, X, Scissors } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black shadow-lg' : 'bg-black/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
            <Scissors className="w-8 h-8 text-gold rotate-90" />
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">WESTSIDE</h1>
              <p className="text-xs text-gold tracking-widest">BARBERS</p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`text-sm font-medium tracking-wide transition-colors ${
                  currentPage === link.id
                    ? 'text-gold'
                    : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:0983888811"
              className="bg-gold text-black px-6 py-2.5 font-bold text-sm tracking-wide hover:bg-white transition-colors inline-block"
            >
              CALL NOW
            </a>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                  currentPage === link.id
                    ? 'text-gold bg-gray-900'
                    : 'text-white hover:text-gold hover:bg-gray-900'
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href="tel:0983888811"
              className="block w-full bg-gold text-black px-6 py-3 font-bold text-sm tracking-wide hover:bg-white transition-colors text-center"
            >
              CALL NOW
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
