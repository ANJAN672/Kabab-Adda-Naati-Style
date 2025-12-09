import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-20 bg-stone-100 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <span className="text-amber-700 tracking-[0.2em] text-sm font-bold uppercase">Discover Our Legacy</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight">
              A JOURNEY OF SPICE AND TRADITION SINCE 1998
            </h2>
            <p className="text-stone-600 text-lg leading-relaxed">
              Established in the heart of the city, Kabab Adda started as a humble shack serving the spiciest, most authentic Naati style dishes. We take pride in our "Koli Saaru" and charcoal-grilled Kababs, using recipes passed down through three generations.
            </p>
            <p className="text-stone-600 text-lg leading-relaxed">
              Our commitment to using locally sourced meats, fresh spices ground daily, and traditional cooking methods ensures every bite transports you to the rustic countryside.
            </p>
          </div>
          <div className="order-1 md:order-2 relative h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover rounded-sm shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-amber-600 z-[-1] hidden md:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
