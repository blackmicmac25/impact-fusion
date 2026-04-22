import React from 'react';
import { Check, Plus } from 'lucide-react';

const Offers: React.FC = () => {
  return (
    <section id="offres" className="py-24 bg-impact-black">
        <div className="container mx-auto px-6">
            <div className="text-center mb-16" data-aos="fade-up">
                <span className="text-impact-orange font-bold uppercase tracking-widest text-sm mb-2 block">Choisir votre niveau</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold uppercase">Deux formules <span className="text-white/30">sur mesure</span></h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                {/* Signature */}
                <div className="bg-impact-dark p-10 border border-white/5 hover:border-impact-orange transition-all group" data-aos="fade-right">
                    <h3 className="text-2xl font-display font-bold uppercase text-white mb-2">Executive Signature</h3>
                    <p className="text-impact-orange text-sm font-bold uppercase mb-6 tracking-widest italic">Managers & Entrepreneurs</p>
                    <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                        Pour ceux amenés à prendre la parole de manière ponctuelle : réunions, séminaires, présentations pitch. Objectif : aisance, clarté et crédibilité.
                    </p>
                    <ul className="space-y-4 mb-10 text-sm text-gray-300">
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Analyse des dernières prestations</li>
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Exercices pratiques ciblés</li>
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Feedbacks personnalisés</li>
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Aide à la préparation du discours</li>
                    </ul>
                    <a href="#contact" className="block w-full text-center border border-white/20 py-4 font-display font-bold uppercase group-hover:bg-impact-orange group-hover:text-black group-hover:border-impact-orange transition-all">
                        En savoir plus
                    </a>
                </div>

                {/* Premium */}
                <div className="bg-impact-dark p-10 border-2 border-impact-orange relative shadow-[0_0_30px_rgba(255,153,0,0.1)]" data-aos="fade-left">
                    <div className="absolute top-0 right-0 bg-impact-orange text-black px-4 py-1 text-xs font-display font-bold uppercase">Recommandé</div>
                    <h3 className="text-2xl font-display font-bold uppercase text-white mb-2">Executive Premium</h3>
                    <p className="text-impact-orange text-sm font-bold uppercase mb-6 tracking-widest italic">Dirigeants & Membres CODIR</p>
                    <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                        Pour enjeux de haute visibilité et d'influence. Objectif : convaincre, fédérer et asseoir son leadership sur des scènes stratégiques.
                    </p>
                    <ul className="space-y-4 mb-10 text-sm text-gray-300">
                        <li className="flex items-center gap-3 font-bold text-white"><Plus className="w-5 h-5 text-impact-orange" /> Tout le contenu Signature</li>
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Présence sur discours à fort enjeu</li>
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Captation vidéo & Débriefing expert</li>
                        <li className="flex items-center gap-3"><Check className="w-5 h-5 text-impact-orange" /> Travail spécifique d'influence</li>
                    </ul>
                    <a href="#contact" className="block w-full text-center bg-impact-orange text-black py-4 font-display font-bold uppercase hover:bg-white transition-all">
                        Réserver Premium
                    </a>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Offers;