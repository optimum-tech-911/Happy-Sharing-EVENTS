import React from 'react';
import { ServiceItem } from '../types';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  service: ServiceItem;
  compact?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, compact = false }) => {
  const Icon = service.icon;

  if (compact) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-navy/10 hover:shadow-xl hover:border-brand-coral/30 transition-all duration-300 group h-full flex flex-col">
        <div className="w-12 h-12 bg-brand-coral/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-coral group-hover:text-brand-navy transition-colors duration-300">
          <Icon className="w-6 h-6 text-brand-coral group-hover:text-white" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
        <p className="text-slate-600 text-sm flex-grow line-clamp-3">{service.description}</p>
        <div className="mt-4 pt-4 border-t border-slate-50 flex items-center text-brand-coral font-medium text-sm group-hover:translate-x-1 transition-transform">
          En savoir plus <ArrowRight className="ml-1 w-4 h-4" />
        </div>
      </div>
    );
  }

  const backgroundStyle = service.background
    ? {
        backgroundImage: `linear-gradient(160deg, rgba(6,25,29,0.92), rgba(6,25,29,0.65)), url(${service.background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        backgroundImage: 'linear-gradient(135deg, rgba(6,25,29,0.95), rgba(6,25,29,0.7))',
      };

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-lg border border-brand-navy/10 flex flex-col md:flex-row transition-all hover:shadow-2xl">
      <div
        className="p-8 md:w-1/3 flex flex-col items-center justify-center text-center relative overflow-hidden text-white"
        style={backgroundStyle}
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-mustard to-brand-coral"></div>
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm">
          <Icon className="w-10 h-10 text-brand-mustard" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
        <div className="mt-4 inline-block px-4 py-1 bg-white/10 rounded-full text-xs text-brand-coral font-semibold uppercase tracking-wider">
          Expertise
        </div>
      </div>
      <div className="relative p-8 md:w-2/3 flex flex-col justify-center">
        <h4 className="text-lg font-semibold text-brand-navy mb-4">Le defi</h4>
        <p className="text-slate-700 mb-6 leading-relaxed">{service.description}</p>
        
        <div className="bg-brand-coral/10 p-6 rounded-xl border-l-4 border-brand-coral">
          <h4 className="text-sm font-bold text-brand-coral uppercase tracking-wide mb-2">Benefice Client</h4>
          <p className="text-slate-800 font-medium italic">"{service.benefit}"</p>
        </div>
        
        <div className="mt-8 flex justify-end">
           <Link to="/contact" className="text-brand-coral font-semibold hover:text-brand-navy transition-colors flex items-center">
             Demander un devis pour ce service <ArrowRight className="ml-2 w-5 h-5" />
           </Link>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
