import React from 'react';
import { Clock, MapPin, Users, UserPlus, Check } from 'lucide-react';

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
                    <Clock className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Durée</h4>
                    <p className="text-gray-400 text-xs font-bold">2 Jours</p>
                </div>
                <div className="text-center border-r border-white/10 last:border-0 flex flex-col items-center">
                    <MapPin className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Lieu</h4>
                    <p className="text-gray-400 text-xs font-bold">Vos locaux ou externe</p>
                </div>
                <div className="text-center border-r border-white/10 last:border-0 flex flex-col items-center">
                    <Users className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Public</h4>
                    <p className="text-gray-400 text-xs font-bold">Dirigeants, Managers</p>
                </div>
                <div className="text-center flex flex-col items-center">
                    <UserPlus className="text-impact-orange mb-2 w-6 h-6" />
                    <h4 className="font-display font-bold text-white uppercase text-sm">Groupe</h4>
                    <p className="text-gray-400 text-xs font-bold">6 à 10 personnes</p>
                </div>
            </div>

            {/* Final CTA Grid */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold uppercase mb-6 leading-none text-white">
                        Passez au niveau <br/><span className="text-impact-orange">supérieur</span>
                    </h2>
                    <p className="text-gray-300 mb-8 text-lg font-light">
                        Vous souhaitez renforcer l’impact des prises de parole de vos équipes ou préparer un événement stratégique ?
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center text-gray-400 font-bold">
                            <Check className="text-impact-orange mr-3 w-5 h-5" /> Compétence clé utile dès le lendemain
                        </div>
                        <div className="flex items-center text-gray-400 font-bold">
                            <Check className="text-impact-orange mr-3 w-5 h-5" /> Image renforcée de l'entreprise
                        </div>
                        <div className="flex items-center text-gray-400 font-bold">
                            <Check className="text-impact-orange mr-3 w-5 h-5" /> Leadership développé
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-impact-dark p-8 border border-white/10 shadow-2xl relative">
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-impact-orange"></div>
                    <div className="absolute -bottom-2 -left-2 w-10 h-10 border border-impact-orange"></div>
                    
                    <h3 className="font-display font-bold text-2xl uppercase mb-2 text-white">Parlons-en 15 minutes</h3>
                    <p className="text-gray-500 text-xs mb-6 font-bold">Entretien de cadrage pour coller à votre réalité.</p>
                    
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <input 
                              type="text" 
                              placeholder="Votre Nom" 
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
                                <option>Type de besoin...</option>
                                <option>Formation Équipe</option>
                                <option>Coaching Dirigeant</option>
                                <option>Conférence</option>
                            </select>
                        </div>
                        <button type="submit" className="w-full bg-impact-orange text-black font-display font-bold uppercase text-lg py-4 hover:bg-white hover:text-black transition-all duration-300 mt-2">
                            Prendre RDV Découverte
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Contact;