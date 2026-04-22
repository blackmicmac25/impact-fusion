import React from 'react';
import { Check, Quote } from 'lucide-react';

const Solution: React.FC = () => {
  return (
    <section id="solution" className="py-24 bg-black relative overflow-hidden">
        {/* Orange accent blur */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-impact-orange/5 blur-3xl rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2" data-aos="fade-right">
                <span className="bg-impact-orange text-black font-bold text-xs px-2 py-1 uppercase mb-4 inline-block">Solution</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-8 leading-tight text-white">
                    La Méthode <span className="text-impact-orange">IMPACT®</span>
                </h2>
                <h3 className="text-xl text-white font-medium mb-6 border-l-4 border-impact-orange pl-4">
                    “Prendre la parole en public avec aisance & impact”
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                    Une méthode éprouvée pour transformer chaque prise de parole en levier de leadership et d’influence.
                </p>

                <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                        <Check className="text-impact-orange mt-1 mr-4 w-5 h-5" />
                        <div>
                            <strong className="text-white block font-display uppercase">100% Pratique</strong>
                            <span className="text-gray-500 text-sm">Alternance de démonstrations, exercices et mises en situation.</span>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <Check className="text-impact-orange mt-1 mr-4 w-5 h-5" />
                        <div>
                            <strong className="text-white block font-display uppercase">0 Blabla Inutile</strong>
                            <span className="text-gray-500 text-sm">Uniquement des techniques applicables immédiatement “sur le terrain”.</span>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <Check className="text-impact-orange mt-1 mr-4 w-5 h-5" />
                        <div>
                            <strong className="text-white block font-display uppercase">Feedback Temps Réel</strong>
                            <span className="text-gray-500 text-sm">Correction personnalisée pour chaque participant.</span>
                        </div>
                    </li>
                </ul>
            </div>

            <div className="lg:w-1/2 w-full" data-aos="zoom-in">
                {/* Result Box */}
                <div className="bg-impact-dark p-8 md:p-12 border border-white/5 relative">
                    <div className="absolute -top-3 -right-3 text-6xl text-impact-orange opacity-20">
                        <Quote className="w-16 h-16" />
                    </div>
                    <h3 className="font-display font-bold text-2xl uppercase mb-6 text-impact-orange">Résultats Concrets</h3>
                    <div className="space-y-6">
                        <div className="flex gap-4 items-center border-b border-white/5 pb-4">
                            <span className="font-display font-bold text-3xl text-gray-700">01</span>
                            <p className="text-gray-300 text-sm">Prendre la parole avec calme, assurance et autorité, même à fort enjeu.</p>
                        </div>
                        <div className="flex gap-4 items-center border-b border-white/5 pb-4">
                            <span className="font-display font-bold text-3xl text-gray-700">02</span>
                            <p className="text-gray-300 text-sm">Transformer le stress en énergie positive et maîtriser ses émotions.</p>
                        </div>
                        <div className="flex gap-4 items-center border-b border-white/5 pb-4">
                            <span className="font-display font-bold text-3xl text-gray-700">03</span>
                            <p className="text-gray-300 text-sm">Structurer un discours clair, mémorable et orienté décision.</p>
                        </div>
                        <div className="flex gap-4 items-center">
                            <span className="font-display font-bold text-3xl text-gray-700">04</span>
                            <p className="text-gray-300 text-sm">Captiver l'auditoire par le storytelling et le non-verbal.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Solution;