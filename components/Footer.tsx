import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-16 border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="space-y-6">
            <h3 className="text-2xl font-serif text-amber-50 font-bold">Kabab Adda</h3>
            <p className="text-sm leading-relaxed">
              Serving the most authentic Naati style non-veg delicacies in Tumakuru since 1998. Experience tradition on a plate.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="w-5 h-5"/></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="w-5 h-5"/></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Location</h4>
            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <p>2nd Cross, M.G Road,<br/>Tumakuru - 572101<br/>Karnataka, India</p>
            </div>
            <a href="#" className="text-amber-600 text-sm mt-2 block hover:underline ml-8">View on Google Maps</a>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Contact</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-600" />
                <span>+91 95357 90900</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-600" />
                <span>contact@kababadda.in</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Hours</h4>
            <div className="space-y-2 text-sm">
              <p><span className="text-white">Sun-Sat:</span> 12:00 PM - 4:00 PM</p>
              <p className="pl-14">6:00 PM - 10:30 PM</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-stone-900 mt-16 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Kabab Adda Naati Style. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
