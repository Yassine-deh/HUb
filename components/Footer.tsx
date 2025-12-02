import React from 'react';
import { MapPin, Phone, Mail, Instagram, Linkedin, Facebook } from 'lucide-react';

export const Footer = () => {
  return (
    <footer id="location" className="bg-white pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="font-heading font-bold text-2xl text-brand-dark">HUBSTATION</div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Agadir's premium workspace for forward-thinking professionals. Join a community that inspires growth.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-dark hover:bg-brand-terra hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-dark hover:bg-brand-terra hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-brand-cream flex items-center justify-center text-brand-dark hover:bg-brand-terra hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-brand-dark mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-terra shrink-0" size={18} />
                <span>Ave Hassan II, Agadir 80000, Morocco</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-terra shrink-0" size={18} />
                <span>+212 5 28 00 00 00</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-terra shrink-0" size={18} />
                <span>hello@hubstation.ma</span>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-brand-dark mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><a href="#" className="hover:text-brand-terra">About Us</a></li>
              <li><a href="#" className="hover:text-brand-terra">Careers</a></li>
              <li><a href="#" className="hover:text-brand-terra">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-terra">Terms of Service</a></li>
            </ul>
          </div>

          {/* Map */}
          <div className="h-64 w-full rounded-2xl overflow-hidden bg-gray-200 relative border border-gray-100 shadow-sm">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27518.857341546878!2d-9.601196!3d30.421114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3b6e900555555%3A0x1234567890!2sAgadir%2C%20Morocco!5e0!3m2!1sen!2sus!4v1600000000000!5m2!1sen!2sus" 
               width="100%" 
               height="100%" 
               style={{border:0}} 
               allowFullScreen={true} 
               loading="lazy"
               referrerPolicy="no-referrer-when-downgrade"
               title="HubStation Location Map"
               className="w-full h-full"
             ></iframe>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} HUBSTATION. All rights reserved.
        </div>
      </div>
    </footer>
  );
};