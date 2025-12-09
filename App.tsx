import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Footer from './components/Footer';
import Admin from './components/Admin';
import AIKitchen from './components/AIKitchen';
import { MenuItem } from './types';
import { INITIAL_MENU } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    // Load from local storage or use initial
    const saved = localStorage.getItem('kabab_adda_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });

  useEffect(() => {
    localStorage.setItem('kabab_adda_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onReserve={() => setCurrentPage('contact')} />
            <About />
            <Menu items={menuItems.slice(0, 3)} /> {/* Show top 3 on home */}
            <div className="text-center pb-20 bg-stone-950">
               <button onClick={() => setCurrentPage('menu')} className="text-amber-500 hover:text-white underline underline-offset-4">View Full Menu</button>
            </div>
          </>
        );
      case 'about':
        return <About />;
      case 'menu':
        return <Menu items={menuItems} />;
      case 'ai-kitchen':
        return <AIKitchen />;
      case 'admin':
        return <Admin menuItems={menuItems} setMenuItems={setMenuItems} />;
      case 'contact':
        // Just scroll to footer effectively, or show a contact specific page. 
        // For now, we'll render the Home page but maybe scroll to footer logic could be added, 
        // but simplest is just rendering home and letting footer be visible.
        // Actually let's make a simple contact placeholder above footer.
        return (
          <div className="py-32 text-center bg-stone-950 text-white min-h-[60vh] flex flex-col justify-center">
             <h2 className="text-4xl font-serif text-amber-500 mb-4">Contact Us</h2>
             <p className="max-w-md mx-auto text-stone-400">Please refer to the footer for location details or call us directly to book a table for large groups.</p>
          </div>
        );
      default:
        return <Hero onReserve={() => setCurrentPage('contact')} />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col font-sans">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
