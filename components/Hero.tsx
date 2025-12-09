import React from 'react';

interface HeroProps {
  onReserve: () => void;
}

const Hero: React.FC<HeroProps> = ({ onReserve }) => {
  return (
    <div className="relative h-[90vh] overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1596450524479-7880949d211b?q=80&w=2500&auto=format&fit=crop"
          alt="Kabab background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/40 to-stone-950" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="block w-24 h-1 bg-amber-600 mx-auto mb-8"></span>
        <h1 className="text-5xl md:text-7xl font-bold font-serif text-white mb-6 leading-tight drop-shadow-lg">
          SAVOR AUTHENTIC <br />
          <span className="text-amber-500">NAATI FLAVORS</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Experience a culinary journey at Kabab Adda, where fiery spices meet traditional firewood cooking. Relish our signature non-veg delicacies crafted with passion.
        </p>
        <button
          onClick={onReserve}
          className="px-8 py-4 bg-transparent border-2 border-amber-500 text-amber-500 font-bold tracking-widest uppercase hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all duration-300 transform hover:scale-105"
        >
          Reserve Your Table
        </button>
      </div>
    </div>
  );
};

export default Hero;
