import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { PageRoutes } from '../types';

const Hero: React.FC = () => {
  return (
    <div className="relative bg-brand-navy overflow-hidden min-h-[600px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Workshop collaboration" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/85 to-brand-navy/50"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(212,175,55,0.22),transparent_45%)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-0">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-coral/15 text-brand-coral border border-brand-coral/30 text-sm font-medium mb-6 animate-fade-in-up">
            <Star className="w-3 h-3 text-brand-navy fill-current" />
            <span>Consultante RH & RSE en Occitanie</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Transformez vos <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-coral to-brand-mustard">obligations RH</span> en levier de performance.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-lg">
            Diagnostiquez, structurez et opérez vos ressources humaines. Alliez enfin sérénité et efficacité avec une approche simple et humaine.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to={PageRoutes.CONTACT}
              className="inline-flex justify-center items-center px-8 py-4 bg-gradient-to-r from-brand-coral to-brand-mustard text-brand-navy rounded-xl font-semibold transition-all duration-300 shadow-xl shadow-brand-coral/30 hover:shadow-brand-coral/50 transform hover:-translate-y-1"
            >
              Demander un diagnostic
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            
            <Link 
              to={PageRoutes.SERVICES}
              className="inline-flex justify-center items-center px-8 py-4 bg-transparent border border-brand-coral/50 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Découvrir mes services
            </Link>
          </div>
        </div>
      </div>
      
      {/* Floating stats or badges */}
      <div className="absolute bottom-0 right-0 p-8 hidden lg:block">
         <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-brand-coral/30 max-w-xs shadow-lg shadow-brand-navy/30">
            <p className="text-brand-mustard font-bold text-3xl mb-1">2019</p>
            <p className="text-white text-sm">Année de création</p>
            <div className="mt-4 border-t border-white/10 pt-4">
               <p className="text-brand-coral font-bold text-3xl mb-1">PME/ETI</p>
               <p className="text-white text-sm">Spécialisation Occitanie</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Hero;
