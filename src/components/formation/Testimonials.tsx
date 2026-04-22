import React from 'react';
import { Linkedin } from 'lucide-react';
import { TESTIMONIALS } from '../../constants/formation-constants';

const Testimonials: React.FC = () => {
  return (
    <section id="temoignages" className="py-24 bg-black relative">
        <div className="container mx-auto px-6">
             <div className="text-center mb-16" data-aos="fade-up">
                <span className="text-impact-orange font-bold uppercase tracking-widest text-sm mb-2 block">Témoignages</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold uppercase">Ils ont osé la <span className="text-white/30">Transformation</span></h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((t, index) => (
                    <div 
                        key={t.id} 
                        className="bg-impact-dark p-8 border border-white/5 relative hover:border-white/10 transition-colors" 
                        data-aos="fade-up" 
                        data-aos-delay={(index + 1) * 100}
                    >
                        <div className="text-impact-orange text-4xl font-serif absolute top-4 left-4">“</div>
                        <p className="text-gray-400 italic mb-6 mt-4 relative z-10 text-sm leading-relaxed">
                            {t.content}
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-impact-orange rounded-full flex items-center justify-center font-bold text-black font-display">
                                {t.initial}
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm uppercase">{t.name}</h4>
                                <p className="text-gray-600 text-xs uppercase">{t.role}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="text-center mt-10">
                 <a href="https://www.linkedin.com/in/ibbombo-osseby-la-methode-impact/" target="_blank" rel="noopener noreferrer" className="text-gray-500 text-sm hover:text-white transition-colors underline flex items-center justify-center gap-2">
                    <Linkedin className="w-4 h-4" /> 
                    Voir les 120+ avis sur LinkedIn
                </a>
            </div>
        </div>
    </section>
  );
};

export default Testimonials;