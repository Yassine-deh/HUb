import React from 'react';
import { X } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../utils/cn';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>
      
      <div className="bg-white rounded-3xl w-full max-w-md p-8 relative z-10 shadow-2xl animate-fade-in-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-brand-dark p-2"
        >
          <X size={24} />
        </button>

        <div className="text-center mb-8">
          <h3 className="font-heading text-2xl font-bold text-brand-dark">Join the Hub</h3>
          <p className="text-gray-500 text-sm mt-2">Fill out the form and we'll schedule your tour.</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Booking Request Sent!'); onClose(); }}>
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Full Name</label>
            <input 
              type="text" 
              required
              className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-olive/20 focus:border-brand-olive transition-all"
              placeholder="John Doe"
            />
          </div>
          
          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-olive/20 focus:border-brand-olive transition-all"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Interest</label>
            <select className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-olive/20 focus:border-brand-olive transition-all text-gray-700">
              <option>Dedicated Desk</option>
              <option>Private Office</option>
              <option>Podcast Studio</option>
              <option>Meeting Room</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Preferred Date</label>
            <input 
              type="date" 
              className="w-full bg-brand-cream border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-olive/20 focus:border-brand-olive transition-all text-gray-700"
            />
          </div>

          <Button fullWidth type="submit" className="mt-4">
            Confirm Booking Request
          </Button>
        </form>
      </div>
    </div>
  );
};