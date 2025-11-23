import React from 'react';
import { ServiceItem } from '../types';
import { Users, FileSearch, TrendingUp, Heart, Settings, Briefcase, GraduationCap } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import diagnosticBg from '../src/assets/diagnostic.png';
import recrutementBg from '../src/assets/recrutement.png';
import gpecBg from '../src/assets/gpec.png';
import relationsBg from '../src/assets/relations.png';
import transitionBg from '../src/assets/transition.png';
import changementBg from '../src/assets/changement.png';

const allServices: ServiceItem[] = [
  {
    id: 'diagnostic',
    title: 'Diagnostic & Structuration RH',
    description:
      "Je realise un audit complet de vos pratiques RH pour identifier les zones de risque et les opportunites d'optimisation. Nous mettons ensuite en place des processus clairs (onboarding, entretiens annuels, gestion administrative) pour securiser votre activite.",
    benefit: 'Vous gagnez du temps, fiabilisez votre fonction RH et clarifiez les responsabilites de chacun.',
    icon: FileSearch,
    background: diagnosticBg,
  },
  {
    id: 'recrutement',
    title: 'Recrutement & Marque Employeur',
    description:
      "De la definition du besoin a l'integration du collaborateur. Je vous aide a rediger des offres attractives, sourcer les candidats et mener les entretiens pour denicher les profils alignes avec vos valeurs.",
    benefit: 'Securisez vos embauches et reduisez les couts lies aux erreurs de casting.',
    icon: Users,
    background: recrutementBg,
  },
  {
    id: 'gpec',
    title: 'GPEC & Developpement des Competences',
    description:
      "Gestion Previsionnelle des Emplois et des Competences. Anticipons ensemble les evolutions de vos metiers. Mise en place de plans de formation, cartographie des competences et gestion des carrieres.",
    benefit: 'Une equipe formee et agile, prete a relever les defis de demain.',
    icon: GraduationCap,
    background: gpecBg,
  },
  {
    id: 'relations',
    title: 'Relations Sociales & CSE',
    description:
      "Accompagnement dans le dialogue social, la mise en place et l'animation du Comite Social et Economique (CSE). Gestion des obligations legales et du climat social.",
    benefit: 'Un climat social apaise et constructif, conforme a la legislation.',
    icon: Settings,
    background: relationsBg,
  },
  {
    id: 'rse',
    title: 'Demarche RSE & QSE',
    description:
      "Integration des enjeux sociaux et environnementaux dans votre strategie. Qualite de Vie au Travail (QVT), securite, inclusion et impacts locaux.",
    benefit: 'Federez vos equipes autour de valeurs fortes et ameliorez votre image.',
    icon: Heart,
  },
  {
    id: 'transition',
    title: 'Management de Transition',
    description:
      "Besoin d'un DRH experimente pour une duree determinee ? J'interviens en immersion pour gerer une crise, une fusion, ou structurer le service avant recrutement definitif.",
    benefit: 'Une expertise senior operationnelle immediatement.',
    icon: Briefcase,
    background: transitionBg,
  },
  {
    id: 'change',
    title: 'Conduite du Changement',
    description:
      "Accompagnement des transformations organisationnelles (croissance, digitalisation, reorganisation). Communication interne et ateliers participatifs.",
    benefit: 'Une transformation acceptee et portee par les equipes.',
    icon: TrendingUp,
    background: changementBg,
  },
];

const ServicesPage: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-[#0f2f36] to-[#0a1f25] min-h-screen py-16 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Mes Domaines d'Intervention</h1>
          <p className="text-lg text-slate-200">
            Une offre complete pour securiser et optimiser la fonction RH des PME et ETI.
            Mon approche est pragmatique : <span className="font-semibold text-brand-coral">Identifier, Prioriser, Agir.</span>
          </p>
        </div>

        <div className="space-y-12">
          {allServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-20 bg-white/95 rounded-3xl p-10 shadow-lg text-center border border-brand-navy/10">
          <h3 className="text-2xl font-bold text-brand-navy mb-4">Vous ne trouvez pas exactement ce que vous cherchez ?</h3>
          <p className="text-slate-700 mb-8 max-w-2xl mx-auto">
            Chaque entreprise est unique. Je propose des accompagnements sur-mesure adaptes a votre contexte et votre culture d'entreprise.
          </p>
          <a 
            href="/#/contact" 
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-brand-navy bg-gradient-to-r from-brand-coral to-brand-mustard hover:shadow-xl md:py-4 md:text-lg md:px-10 transition-all shadow-lg shadow-brand-coral/20"
          >
            Contactez-moi pour un devis personnalise
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
