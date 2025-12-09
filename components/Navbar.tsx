import React, { useState } from 'react';
import { Menu, X, Utensils, Lock, Sparkles } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Menu', id: 'menu' },
    { name: 'AI Kitchen', id: 'ai-kitchen', icon: <Sparkles className="w-4 h-4 mr-1" /> },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNav = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-stone-950/90 backdrop-blur-md border-b border-stone-800 text-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => handleNav('home')}>
            <Utensils className="h-8 w-8 text-amber-600 mr-2" />
            <div>
              <h1 className="text-xl font-bold tracking-widest uppercase font-serif">Kabab Adda</h1>
              <p className="text-xs text-stone-400 tracking-wider">NAATI STYLE</p>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center ${
                    currentPage === link.id
                      ? 'text-amber-500'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  {link.icon}
                  {link.name}
                </button>
              ))}
              <button
                onClick={() => handleNav('admin')}
                className="px-4 py-2 bg-transparent border border-amber-600 text-amber-600 rounded hover:bg-amber-600 hover:text-white transition-all text-sm font-medium ml-4"
              >
                ADMIN
              </button>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-stone-900 border-b border-stone-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium flex items-center ${
                  currentPage === link.id
                    ? 'text-amber-500 bg-stone-800'
                    : 'text-stone-300 hover:text-white hover:bg-stone-800'
                }`}
              >
                {link.icon}
                {link.name}
              </button>
            ))}
            <button
              onClick={() => handleNav('admin')}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-amber-600 hover:text-white hover:bg-amber-600"
            >
              Admin Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
