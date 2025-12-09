import React from 'react';
import { MenuItem } from '../types';

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const categories = ['Starter', 'Biryani', 'Main Course', 'Beverage'];

  return (
    <section className="py-24 bg-stone-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-600 tracking-[0.2em] text-sm font-bold uppercase">Explore Our Menu</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-50 mt-4">
            CULINARY DELIGHTS AWAIT
          </h2>
        </div>

        {categories.map((category) => {
          const categoryItems = items.filter(item => item.category === category);
          if (categoryItems.length === 0) return null;

          return (
            <div key={category} className="mb-16">
              <h3 className="text-2xl font-serif text-amber-500 border-b border-stone-800 pb-2 mb-8 inline-block pr-8">
                {category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryItems.map((item) => (
                  <div key={item.id} className="group bg-stone-900 rounded-lg overflow-hidden border border-stone-800 hover:border-amber-700 transition-all duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="p-6 relative">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-amber-50 font-serif">{item.name}</h4>
                        <span className="text-amber-500 font-bold">₹{item.price}</span>
                      </div>
                      <p className="text-stone-400 text-sm mb-4 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Menu;
