import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Facebook } from 'lucide-react';
import { PageRoutes } from '../types';
import logo from '../src/logo.jpg';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-coral shadow-lg shadow-brand-coral/30 bg-white">
                <img src={logo} alt="Happy Sharing Events logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold">Happy Sharing</span>
                <span className="text-brand-coral text-sm font-semibold tracking-wide">EVENTS</span>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              Remettre de la joie et du sens au travail. Chaque projet mérite d'être célébré.
            </p>
            <div className="text-xs text-slate-400">
              <p>SIRET 880 287 149</p>
              <p>Fondé en 2019</p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="col-span-1">
            <h4 className="font-semibold text-lg mb-4 text-brand-mustard">Navigation</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link to={PageRoutes.HOME} className="hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to={PageRoutes.SERVICES} className="hover:text-white transition-colors">Expertises RH & RSE</Link></li>
              <li><Link to={PageRoutes.ABOUT} className="hover:text-white transition-colors">À propos d'Audrey</Link></li>
              <li><Link to={PageRoutes.CONTACT} className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="col-span-1">
            <h4 className="font-semibold text-lg mb-4 text-brand-mustard">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-coral shrink-0" />
                <span>
                  Basée à Pailhès (Hérault)<br />
                  Interventions en Occitanie
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-coral shrink-0" />
                <a href="tel:0612769089" className="hover:text-white transition-colors">06 12 76 90 89</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-coral shrink-0" />
                <a href="mailto:happysharingevents@gmail.com" className="hover:text-white transition-colors">happysharingevents@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Social Column */}
          <div className="col-span-1">
            <h4 className="font-semibold text-lg mb-4 text-brand-mustard">Suivez-nous</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-coral transition-all duration-300">
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-coral transition-all duration-300">
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
            <p className="text-xs text-slate-400 italic">
              "Allier le bien-être à la performance, c’est possible !"
            </p>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Happy Sharing Events. Tous droits réservés.</p>
          <div className="mt-2 md:mt-0 flex space-x-4">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
