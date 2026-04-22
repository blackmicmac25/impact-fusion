import React from 'react';
import { Activity, Layers, UserX } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section id="probleme" className="py-24 bg-impact-dark relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-impact-orange to-transparent"></div>
        
        <div className="container mx-auto px-6">
            <div className="text-center mb-20 max-w-3xl mx-auto" data-aos="fade-up">
                <span className="text-impact-orange font-bold uppercase tracking-widest text-sm mb-2 block">Le Constat</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold uppercase mb-6">Même les meilleurs perdent en <span className="text-white/30">crédibilité</span></h2>
                <p className="text-gray-400 text-lg">Aujourd’hui, d’excellents professionnels voient leurs idées sous-valorisées à cause de la forme.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-impact-black p-8 border border-white/5 hover:border-impact-orange transition-colors duration-300 group" data-aos="fade-up" data-aos-delay="100">
                    <div className="w-12 h-12 bg-impact-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-impact-orange transition-colors">
                        <Activity className="text-impact-orange group-hover:text-black w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase mb-4 text-white">Trac & Nervosité</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Perte de moyens lors des réunions ou présentations clients. Le stress prend le dessus sur la compétence.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="bg-impact-black p-8 border border-white/5 hover:border-impact-orange transition-colors duration-300 group" data-aos="fade-up" data-aos-delay="200">
                    <div className="w-12 h-12 bg-impact-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-impact-orange transition-colors">
                        <Layers className="text-impact-orange group-hover:text-black w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase mb-4 text-white">Messages Flous</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Discours mal structurés, trop techniques ou confus. Résultat : le message ne marque pas les esprits.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="bg-impact-black p-8 border border-white/5 hover:border-impact-orange transition-colors duration-300 group" data-aos="fade-up" data-aos-delay="300">
                    <div className="w-12 h-12 bg-impact-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-impact-orange transition-colors">
                        <UserX className="text-impact-orange group-hover:text-black w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase mb-4 text-white">Manque d'Impact</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Voix faible, posture hésitante, regard fuyant. Le fond est bon, mais la forme fait perdre en autorité.
                    </p>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Problem;