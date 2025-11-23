import React from 'react';
import Hero from '../components/Hero';
import { ServiceItem, PageRoutes } from '../types';
import { Users, FileSearch, TrendingUp, Heart } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import { Link } from 'react-router-dom';
import eventSceneOne from '../src/Gemini_Generated_Image_8m1ae88m1ae88m1a.png';
import eventSceneTwo from '../src/Gemini_Generated_Image_ct98nbct98nbct98.png';

const featuredServices: ServiceItem[] = [
  {
    id: '1',
    title: 'Diagnostic & Structuration',
    description: 'Analyse approfondie de vos processus RH existants pour identifier les leviers d\'amélioration et structurer votre organisation.',
    benefit: 'Gagnez du temps et fiabilisez vos obligations légales.',
    icon: FileSearch
  },
  {
    id: '2',
    title: 'Recrutement & Intégration',
    description: 'Accompagnement sur mesure pour attirer les bons talents et réussir leur intégration au sein de vos équipes.',
    benefit: 'Réduisez le turnover et fidélisez vos collaborateurs.',
    icon: Users
  },
  {
    id: '3',
    title: 'Démarche RSE & QSE',
    description: 'Mise en place d\'une politique RSE pragmatique adaptée aux PME pour allier impact positif et performance économique.',
    benefit: 'Renforcez votre marque employeur et donnez du sens.',
    icon: Heart
  },
  {
    id: '4',
    title: 'Management de Transition',
    description: 'Remplacement temporaire ou renfort expert pour piloter des changements stratégiques ou gérer une crise RH.',
    benefit: 'Assurez la continuité opérationnelle sereinement.',
    icon: TrendingUp
  }
];

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <Hero />

      {/* Intro Philosophy Section */}
      <section className="py-20 bg-white/90 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-brand-navy mb-6">
            Allier le <span className="text-brand-coral">bien-être</span> à la <span className="text-brand-coral">performance</span>
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-slate-600 leading-relaxed mb-10">
            Happy Sharing Events est né de la conviction que le travail doit être à la fois un espace de performance et d'épanouissement. 
            Je suis <span className="font-semibold text-brand-navy">Audrey Charpentrat</span>, et j'aide les PME d'Occitanie à transformer leurs contraintes RH en opportunités.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-12">
            <div className="text-center">
              <span className="block text-4xl mb-2">😊</span>
              <h3 className="font-bold text-xl text-brand-navy mb-2">Happy</h3>
              <p className="text-sm text-slate-500">Pour remettre de la joie et du sens au travail.</p>
            </div>
            <div className="text-center">
               <span className="block text-4xl mb-2">🤝</span>
              <h3 className="font-bold text-xl text-brand-navy mb-2">Sharing</h3>
              <p className="text-sm text-slate-500">Pour transmettre, fédérer et grandir ensemble.</p>
            </div>
            <div className="text-center">
               <span className="block text-4xl mb-2">🎉</span>
              <h3 className="font-bold text-xl text-brand-navy mb-2">Events</h3>
              <p className="text-sm text-slate-500">Parce que chaque projet mérite d'être célébré !</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gradient-to-b from-[#0f2f36] to-[#0a1f25]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white">Mes Expertises</h2>
              <p className="mt-2 text-slate-200">Des solutions concrètes et adaptées aux PME.</p>
            </div>
            <Link to={PageRoutes.SERVICES} className="hidden md:block text-brand-coral font-semibold hover:text-brand-mustard transition-colors">
              Voir tous les services &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map(service => (
              <Link to={PageRoutes.SERVICES} key={service.id}>
                <ServiceCard service={service} compact={true} />
              </Link>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to={PageRoutes.SERVICES} className="text-brand-coral font-semibold">
              Voir tous les services &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Visual Story Section */}
      <section className="py-16 bg-gradient-to-r from-[#0a2329]/70 via-[#0a1f25]/60 to-[#0a2329]/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.2em] text-brand-mustard font-semibold">En images</p>
            <h3 className="text-3xl font-bold text-white mt-2">Moments forts & inspirations</h3>
            <p className="mt-3 text-slate-200">
              Des instants qui traduisent l energie partagee en atelier, en accompagnement ou en evenement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-3xl border border-brand-coral/30 shadow-xl shadow-brand-navy/40 bg-brand-navy/50">
              <img
                src={eventSceneOne}
                alt="Equipe en atelier de co-construction"
                className="w-full h-80 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm text-brand-mustard font-semibold">Coaching collectif</p>
                <h4 className="text-xl font-bold text-white">Federer autour d une vision partagee</h4>
                <p className="text-slate-200 text-sm mt-2">
                  Ateliers participatifs pour faire emerger des solutions concretes avec vos equipes.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-brand-coral/30 shadow-xl shadow-brand-navy/40 bg-brand-navy/50">
              <img
                src={eventSceneTwo}
                alt="Rencontre professionnelle et moments d echange"
                className="w-full h-80 object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="text-sm text-brand-mustard font-semibold">Moments inspirants</p>
                <h4 className="text-xl font-bold text-white">Creer du lien et de la confiance</h4>
                <p className="text-slate-200 text-sm mt-2">
                  Des echanges informels pour rassembler les talents et nourrir la dynamique collective.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-brand-coral rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-brand-mustard rounded-full opacity-10 blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à simplifier votre gestion RH ?
          </h2>
          <p className="text-slate-300 text-lg mb-10">
            Discutons de vos enjeux lors d'un premier échange gratuit de 30 minutes.
          </p>
          <Link 
            to={PageRoutes.CONTACT}
            className="inline-block bg-brand-mustard text-brand-navy px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all shadow-lg transform hover:-translate-y-1"
          >
            Planifier un échange
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
