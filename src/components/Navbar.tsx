import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';
import { Logo } from './Logo';

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-2 pb-2 md:pt-10 md:pb-4 px-2 md:px-8 bg-transparent">
      <div className="max-w-[1000px] mx-auto relative z-10">
        <div className="flex justify-between items-center bg-white rounded-full px-5 md:px-8 h-[56px] md:h-[68px] shadow-[0_10px_40px_-10px_rgba(150,100,120,0.15)] ring-1 ring-[#F4B5C1]/10">
          <Link to="/" className="flex items-center gap-2 md:gap-4 group h-full">
            <div className="relative w-[72px] h-[72px] md:w-[120px] md:h-[120px] shrink-0 -ml-5 md:-ml-12 flex items-center justify-center">
              <img 
                src="https://i.postimg.cc/DvNTGzYQ/baby-pink-bow.png" 
                alt="Pink Bow" 
                className="w-full h-full object-contain drop-shadow-xl relative z-20 group-hover:scale-105 transition-transform duration-500 ease-out" 
              />
            </div>
            <h1 className="text-3xl md:text-[40px] font-dancing text-[#A67584] whitespace-nowrap mb-0 md:mb-0.5 capitalize">Sunlight's Crochet</h1>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-7 lg:gap-9 text-[11px] font-sans font-bold uppercase tracking-[0.15em] text-[#B8ABB0] ml-auto mr-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition-colors hover:text-[#A67584] \${
                  location.pathname === link.path ? 'text-[#A67584]' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center">
            <Link
              to="/contact"
              className="px-6 py-2.5 bg-transparent border border-[#A67584] text-[#A67584] rounded-full text-[11px] font-sans font-bold hover:bg-[#A67584] hover:text-white transition-all duration-300 uppercase tracking-[0.05em] whitespace-nowrap"
            >
              CUSTOM ORDER
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center mr-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#8D6E63] hover:text-[#F4B5C1] focus:outline-none p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#F4B5C1]/30 shadow-xl mt-2 mx-4 rounded-[24px] overflow-hidden">
          <div className="px-6 py-6 space-y-4 flex flex-col text-sm font-bold uppercase tracking-widest">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`transition-colors \${
                  location.pathname === link.path ? 'text-[#D88D9F]' : 'text-[#8D6E63]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="px-5 py-3 bg-[#F4B5C1] text-white rounded-full text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 w-full mt-4"
            >
              <span>Custom Order</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
