import React from 'react';
import { CalendarCheck, Video, UserCircle, Clock, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Merci ! Ibbombo reviendra vers vous rapidement.');
  };

  return (
    <section id="contact" className="py-24 relative bg-black">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')" }}></div>
        
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
            {/* Practical Info Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-impact-dark p-8 border-t-4 border-impact-orange mb-16 shadow-lg" data-aos="fade-up">
                <div className="text-center border-r border-white/10 last:border-0 flex flex-col items-center">
                    <CalendarCheck className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Durée</h4>
                    <p className="text-gray-400 text-xs font-bold">8 Semaines (60j)</p>
                </div>
                <div className="text-center border-r border-white/10 last:border-0 flex flex-col items-center">
                    <Video className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Format</h4>
                    <p className="text-gray-400 text-xs font-bold">Visioconférence</p>
                </div>
                <div className="text-center border-r border-white/10 last:border-0 flex flex-col items-center">
                    <UserCircle className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Cible</h4>
                    <p className="text-gray-400 text-xs font-bold">Dirigeants & Cadres</p>
                </div>
                <div className="text-center flex flex-col items-center">
                    <Clock className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Séances</h4>
                    <p className="text-gray-400 text-xs font-bold">1h30 / séance</p>
                </div>
            </div>

            {/* Final CTA Grid */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-6 leading-none text-white">
                        Passez au niveau <br/><span className="text-impact-orange">Executive</span>
                    </h2>
                    <p className="text-gray-300 mb-8 text-lg font-light">
                        Prêt à transformer votre impact oratoire ? Prenons 15 minutes pour évaluer votre situation et vos besoins.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center text-gray-400 font-bold">
                            <Check className="text-impact-orange mr-3 w-5 h-5" /> Accompagnement 100% sur mesure
                        </div>
                        <div className="flex items-center text-gray-400 font-bold">
                            <Check className="text-impact-orange mr-3 w-5 h-5" /> Leadership et influence renforcés
                        </div>
                        <div className="flex items-center text-gray-400 font-bold">
                            <Check className="text-impact-orange mr-3 w-5 h-5" /> Résultats concrets en 60 jours
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-impact-dark p-8 border border-white/10 shadow-2xl relative">
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-impact-orange"></div>
                    <div className="absolute -bottom-2 -left-2 w-10 h-10 border border-impact-orange"></div>
                    
                    <h3 className="font-display font-bold text-2xl uppercase mb-2 text-white">Diagnostic Offert</h3>
                    <p className="text-gray-500 text-xs mb-6 font-bold">Réservez votre créneau de 15 min avec Ibbombo.</p>
                    
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <input 
                              type="text" 
                              placeholder="Votre Nom & Prénom" 
                              className="w-full bg-black border border-white/10 p-4 text-white text-sm focus:border-impact-orange focus:outline-none transition-colors placeholder-gray-600 font-bold"
                              required 
                            />
                        </div>
                        <div>
                            <input 
                              type="email" 
                              placeholder="Email Professionnel" 
                              className="w-full bg-black border border-white/10 p-4 text-white text-sm focus:border-impact-orange focus:outline-none transition-colors placeholder-gray-600 font-bold"
                              required 
                            />
                        </div>
                        <div>
                            <select className="w-full bg-black border border-white/10 p-4 text-gray-400 text-sm focus:border-impact-orange focus:outline-none appearance-none font-bold">
                                <option>Sélectionnez votre offre...</option>
                                <option>Executive Signature</option>
                                <option>Executive Premium</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-impact-orange text-black font-display font-bold uppercase text-lg py-4 hover:bg-white hover:text-black transition-all duration-300 mt-2">
                            Réserver mon diagnostic
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Contact;