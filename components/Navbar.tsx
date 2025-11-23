import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PageRoutes } from '../types';
import logo from '../src/logo.jpg';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Accueil', path: PageRoutes.HOME },
    { name: 'Expertises', path: PageRoutes.SERVICES },
    { name: 'À Propos', path: PageRoutes.ABOUT },
    { name: 'Contact', path: PageRoutes.CONTACT },
  ];

  return (
    <nav className="fixed w-full z-50 bg-gradient-to-r from-brand-navy/95 via-brand-navy/90 to-brand-navy/85 backdrop-blur-md border-b border-brand-coral/30 shadow-lg shadow-brand-navy/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to={PageRoutes.HOME} className="flex-shrink-0 flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-coral shadow-lg shadow-brand-coral/30 group-hover:scale-105 transition-transform duration-300 bg-white">
                <img src={logo} alt="Happy Sharing Events logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white tracking-tight leading-none">
                  Happy Sharing
                </span>
                <span className="font-medium text-sm text-brand-coral tracking-widest leading-none">
                  EVENTS
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 ${
                  isActive(link.path)
                    ? 'text-brand-coral'
                    : 'text-white/80 hover:text-brand-coral'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to={PageRoutes.CONTACT}
              className="bg-gradient-to-r from-brand-coral to-brand-mustard text-brand-navy px-5 py-2.5 rounded-full font-semibold text-sm hover:shadow-xl transition-all duration-200 shadow-lg shadow-brand-coral/30"
            >
              Diagnostic Gratuit
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-brand-coral focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-navy border-t border-brand-coral/30 text-white">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-brand-coral bg-white/5'
                    : 'text-white/80 hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to={PageRoutes.CONTACT}
              onClick={() => setIsOpen(false)}
              className="block w-full text-center mt-4 bg-gradient-to-r from-brand-coral to-brand-mustard text-brand-navy px-5 py-3 rounded-lg font-semibold hover:shadow-xl"
            >
              Demander un diagnostic
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
