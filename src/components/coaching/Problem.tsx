import React from 'react';
import { Zap, ShieldAlert, Target } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section id="probleme" className="py-24 bg-impact-dark relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-impact-orange to-transparent"></div>
        
        <div className="container mx-auto px-6">
            <div className="text-center mb-20 max-w-3xl mx-auto" data-aos="fade-up">
                <span className="text-impact-orange font-bold uppercase tracking-widest text-sm mb-2 block">Le Défi</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold uppercase mb-6">Savoir quoi dire ne suffit plus pour <span className="text-white/30">convaincre</span></h2>
                <p className="text-gray-400 text-lg">Beaucoup de professionnels compétents peinent à incarner leur message à l'oral, perdant en influence au moment crucial.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-impact-black p-8 border border-white/5 hover:border-impact-orange transition-colors duration-300 group" data-aos="fade-up" data-aos-delay="100">
                    <div className="w-12 h-12 bg-impact-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-impact-orange transition-colors">
                        <Zap className="text-impact-orange group-hover:text-black w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase mb-4 text-white">Leadership bridé</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Un manque de présence ou une gestuelle hésitante qui freine votre autorité naturelle auprès des équipes ou du CODIR.
                    </p>
                </div>

                {/* Card 2 */}
                <div className="bg-impact-black p-8 border border-white/5 hover:border-impact-orange transition-colors duration-300 group" data-aos="fade-up" data-aos-delay="200">
                    <div className="w-12 h-12 bg-impact-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-impact-orange transition-colors">
                        <ShieldAlert className="text-impact-orange group-hover:text-black w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase mb-4 text-white">Stress de l'exposition</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        La difficulté à gérer la pression lors de prises de parole à fort enjeu stratégique ou médiatique.
                    </p>
                </div>

                {/* Card 3 */}
                <div className="bg-impact-black p-8 border border-white/5 hover:border-impact-orange transition-colors duration-300 group" data-aos="fade-up" data-aos-delay="300">
                    <div className="w-12 h-12 bg-impact-orange/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-impact-orange transition-colors">
                        <Target className="text-impact-orange group-hover:text-black w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-display font-bold uppercase mb-4 text-white">Message dilué</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        Un discours qui manque de clarté et de storytelling, échouant à fédérer ou à emporter la décision.
                    </p>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Problem;