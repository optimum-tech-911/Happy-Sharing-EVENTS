import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: 'diagnostic',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', company: '', subject: 'diagnostic', message: '' });
    }, 1500);
  };

  return (
    <div className="bg-gradient-to-b from-[#0f2f36] to-[#0a1f25] min-h-screen py-12 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Contactez-moi</h1>
          <p className="text-lg text-slate-200 max-w-2xl mx-auto">
            Vous souhaitez structurer votre démarche RH, recruter de nouveaux talents ou simplement échanger sur vos problématiques ?
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Info Card */}
          <div className="bg-brand-navy rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-coral rounded-full opacity-10 blur-3xl -mr-16 -mt-16"></div>
            
            <h2 className="text-2xl font-bold mb-8 relative z-10">Coordonnées</h2>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-mustard" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Téléphone</h3>
                  <p className="text-slate-300 mb-1">Du lundi au vendredi, 9h-18h</p>
                  <a href="tel:0612769089" className="text-xl font-bold hover:text-brand-mustard transition-colors">06 12 76 90 89</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-brand-mustard" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Email</h3>
                  <p className="text-slate-300 mb-1">Réponse sous 24h ouvrées</p>
                  <a href="mailto:happysharingevents@gmail.com" className="text-lg font-medium hover:text-brand-mustard transition-colors break-all">happysharingevents@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-mustard" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">Localisation</h3>
                  <p className="text-slate-300">
                    Basée à Pailhès (34490)<br />
                    Interventions dans tout l'Hérault et l'Occitanie.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 relative z-10">
              <p className="text-sm text-slate-400 italic">
                "Simple, rapide, efficace. J'interviens au plus près de vos équipes."
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-10 shadow-lg border border-slate-100">
            <h2 className="text-2xl font-bold text-brand-navy mb-6">Envoyez-moi un message</h2>
            
            {status === 'success' ? (
              <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-8 rounded-xl text-center">
                <h3 className="text-xl font-bold mb-2">Message envoyé !</h3>
                <p>Merci de m'avoir contactée. Je reviens vers vous très rapidement.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-4 text-sm font-semibold underline hover:text-green-800"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nom & Prénom</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-shadow outline-none"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email professionnel</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-shadow outline-none"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-2">Entreprise</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-shadow outline-none"
                    placeholder="Nom de votre structure"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-2">Objet de la demande</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-shadow outline-none bg-white"
                  >
                    <option value="diagnostic">Demande de diagnostic gratuit (30 min)</option>
                    <option value="recrutement">Besoin en recrutement</option>
                    <option value="rse">Accompagnement RSE</option>
                    <option value="formation">Formation / GPEC</option>
                    <option value="autre">Autre demande</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-coral focus:border-transparent transition-shadow outline-none resize-none"
                    placeholder="Décrivez brièvement votre besoin..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-brand-coral text-white font-bold py-4 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/30 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="animate-spin mr-2 w-5 h-5" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer ma demande
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
