import React from 'react';
import { Check, Award } from 'lucide-react';

const Solution: React.FC = () => {
  return (
    <section id="solution" className="py-24 bg-black relative overflow-hidden">
        {/* Orange accent blur */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-impact-orange/5 blur-3xl rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-6 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2" data-aos="fade-right">
                <span className="bg-impact-orange text-black font-bold text-xs px-2 py-1 uppercase mb-4 inline-block">Le Programme</span>
                <h2 className="text-4xl md:text-5xl font-display font-bold uppercase mb-8 leading-tight">
                    Executive <span className="text-impact-orange">1:1</span>
                </h2>
                <h3 className="text-xl text-white font-medium mb-6 border-l-4 border-impact-orange pl-4">
                    “Votre transformation oratoire en 60 jours”
                </h3>
                <p className="text-gray-400 mb-8 leading-relaxed">
                    Un accompagnement haute couture de 8 semaines, conçu pour les agendas exigeants, alliant profondeur psychologique et techniques de terrain.
                </p>

                <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                        <Check className="text-impact-orange mt-1 mr-4 w-5 h-5" />
                        <div>
                            <strong className="text-white block font-display uppercase">Individuel & Confidentiel</strong>
                            <span className="text-gray-500 text-sm">Focus total sur vos blocages spécifiques et vos enjeux réels.</span>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <Check className="text-impact-orange mt-1 mr-4 w-5 h-5" />
                        <div>
                            <strong className="text-white block font-display uppercase">8 Semaines d'Intensité</strong>
                            <span className="text-gray-500 text-sm">Une progression structurée pour des résultats ancrés durablement.</span>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <Check className="text-impact-orange mt-1 mr-4 w-5 h-5" />
                        <div>
                            <strong className="text-white block font-display uppercase">Format Flexible</strong>
                            <span className="text-gray-500 text-sm">Séances de 1h30 en visioconférence, partout dans le monde.</span>
                        </div>
                    </li>
                </ul>
            </div>

            <div className="lg:w-1/2 w-full" data-aos="zoom-in">
                {/* Result Box */}
                <div className="bg-impact-dark p-8 md:p-12 border border-white/5 relative">
                    <div className="absolute -top-3 -right-3 text-6xl text-impact-orange opacity-20">
                        <Award className="w-16 h-16" />
                    </div>
                    <h3 className="font-display font-bold text-2xl uppercase mb-6 text-impact-orange">Bénéfices Directs</h3>
                    <div className="space-y-6">
                        <div className="flex gap-4 items-center border-b border-white/5 pb-4">
                            <span className="font-display font-bold text-3xl text-gray-700">01</span>
                            <p className="text-gray-300 text-sm">Aisance et confiance totale lors des prises de parole à enjeux.</p>
                        </div>
                        <div className="flex gap-4 items-center border-b border-white/5 pb-4">
                            <span className="font-display font-bold text-3xl text-gray-700">02</span>
                            <p className="text-gray-300 text-sm">Impact démultiplié et clarté absolue de votre message.</p>
                        </div>
                        <div className="flex gap-4 items-center border-b border-white/5 pb-4">
                            <span className="font-display font-bold text-3xl text-gray-700">03</span>
                            <p className="text-gray-300 text-sm">Leadership renforcé auprès de vos pairs et subordonnés.</p>
                        </div>
                        <div className="flex gap-4 items-center">
                            <span className="font-display font-bold text-3xl text-gray-700">04</span>
                            <p className="text-gray-300 text-sm">Crédibilité immédiate par une parole incarnée et habitée.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Solution;