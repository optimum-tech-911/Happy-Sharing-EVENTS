import React from 'react';
import { Quote, CheckCircle } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="animate-fade-in bg-white">
      {/* Header Profile Section */}
      <div className="bg-brand-navy text-white pt-20 pb-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-brand-mustard mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-brand-coral mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Audrey Charpentrat</h1>
          <p className="text-xl text-brand-mustard font-medium mb-8">Consultante RH & RSE • HR Happycultrice</p>
          <div className="max-w-3xl mx-auto">
             <Quote className="w-10 h-10 text-white/20 mx-auto mb-4" />
             <p className="text-2xl md:text-3xl font-light italic leading-relaxed text-slate-200">
               "Le travail doit être à la fois un espace de performance et d’épanouissement."
             </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20 relative z-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Image Section */}
            <div className="md:w-5/12 relative min-h-[400px]">
              <img 
                src="https://picsum.photos/600/800?grayscale" 
                alt="Audrey Charpentrat" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-navy/10"></div>
            </div>
            
            {/* Text Section */}
            <div className="md:w-7/12 p-8 md:p-12 lg:p-16">
              <h2 className="text-2xl font-bold text-brand-navy mb-6">Mon Parcours & Ma Mission</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Happy Sharing Events est né en 2019 de mon envie d'apporter une vision plus humaine et pragmatique aux Ressources Humaines.
                </p>
                <p>
                  Basée dans l'Hérault, j'accompagne les entreprises qui traversent des phases de transformation ou de structuration. Mon rôle n'est pas seulement de conseiller, mais de "faire avec" vous.
                </p>
                <p>
                  Je me définis comme une "Happycultrice" RH car je crois profondément qu'une entreprise performante est une entreprise où il fait bon travailler. Mon approche vise à transformer vos contraintes (légales, organisationnelles) en véritables atouts stratégiques.
                </p>
              </div>

              <h3 className="text-xl font-bold text-brand-navy mt-8 mb-4">Mes Valeurs</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-brand-coral mr-3 shrink-0" />
                  <span><strong>Simplicité :</strong> Pas de jargon complexe, des solutions concrètes et applicables immédiatement.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-brand-coral mr-3 shrink-0" />
                  <span><strong>Proximité :</strong> Un ancrage local en Occitanie et une relation de confiance.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-brand-coral mr-3 shrink-0" />
                  <span><strong>Performance :</strong> Le bien-être au service de la réussite économique de l'entreprise.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Timeline / Key Dates Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-brand-navy mb-12">L'histoire Happy Sharing Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl border-t-4 border-brand-mustard text-center hover:shadow-lg transition-shadow">
              <span className="text-4xl font-bold text-slate-200 block mb-4">2019</span>
              <h3 className="font-bold text-lg text-brand-navy mb-2">Création</h3>
              <p className="text-slate-600">Fondation de la société à Pailhès avec l'ambition de servir les PME locales.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border-t-4 border-brand-coral text-center hover:shadow-lg transition-shadow">
              <span className="text-4xl font-bold text-slate-200 block mb-4">Mission</span>
              <h3 className="font-bold text-lg text-brand-navy mb-2">Développement</h3>
              <p className="text-slate-600">Accompagnement de nombreuses structures en Occitanie sur les volets RH & RSE.</p>
            </div>
            <div className="bg-slate-50 p-8 rounded-2xl border-t-4 border-brand-navy text-center hover:shadow-lg transition-shadow">
              <span className="text-4xl font-bold text-slate-200 block mb-4">Vision</span>
              <h3 className="font-bold text-lg text-brand-navy mb-2">Avenir</h3>
              <p className="text-slate-600">Continuer à innover pour allier qualité de vie au travail et performance durable.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;