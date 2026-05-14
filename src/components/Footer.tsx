import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Heart } from 'lucide-react';
import { Logo } from './Logo';

export const Footer = () => {
  return (
    <footer className="bg-[#FFF5F7] border-t border-pink-100 flex flex-col">
      <div className="flex flex-wrap md:flex-row justify-center gap-6 md:gap-12 py-6 bg-white border-b border-pink-50">
        <div className="flex items-center gap-2">
          <span className="text-[#F4B5C1] text-lg">✨</span>
          <span className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-[0.2em]">Custom Orders Available</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#F4B5C1] text-lg">💖</span>
          <span className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-[0.2em]">Handmade with Love</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[#F4B5C1] text-lg">🧶</span>
          <span className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-[0.2em]">Eco-Friendly Yarn</span>
        </div>
      </div>
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-8 h-8 bg-[#F4B5C1] rounded-full flex items-center justify-center text-white">
                <span className="font-serif italic text-lg">S</span>
              </div>
              <span className="font-serif italic font-bold text-lg tracking-tight text-[#D88D9F] uppercase">
                Sunlight's Crochet
              </span>
            </Link>
            <p className="text-[#8D6E63] text-sm max-w-sm mb-6 leading-relaxed">
              Handmade crochet products including bags, sweaters, amigurumi, and more. Each product is made with love, high-quality yarn, and unique designs.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/sunlights_crochet?igsh=eDhzYjZtMDUxZHRw&utm_source=qr" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#D88D9F] border border-pink-50 hover:bg-[#F4B5C1] hover:text-white transition-all shadow-sm">
                <Instagram size={18} />
              </a>
              <a href="mailto:jashanramgarhia51@gmail.com" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#D88D9F] border border-pink-50 hover:bg-[#F4B5C1] hover:text-white transition-all shadow-sm">
                <Mail size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-serif italic font-bold text-lg text-[#5D4037] mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/shop" className="text-[#8D6E63] hover:text-[#F4B5C1] transition-colors">Shop Everything</Link></li>
              <li><Link to="/about" className="text-[#8D6E63] hover:text-[#F4B5C1] transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="text-[#8D6E63] hover:text-[#F4B5C1] transition-colors">Contact & Custom Orders</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif italic font-bold text-lg text-[#5D4037] mb-6">Contact Info</h3>
            <ul className="space-y-4 text-sm font-medium text-[#8D6E63]">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-[#D88D9F] mt-0.5 flex-shrink-0" />
                <span>Shipping Worldwide<br />Made in home studio</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-[#D88D9F] flex-shrink-0" />
                <span>jashanramgarhia51@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-pink-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold uppercase tracking-widest text-[#8D6E63]">
          <p>© {new Date().getFullYear()} Sunlight's Crochet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
