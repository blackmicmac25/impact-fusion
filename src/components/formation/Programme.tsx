import React from 'react';
import { Video } from 'lucide-react';
import { MODULES } from '../../constants/formation-constants';

const Programme: React.FC = () => {
  return (
    <section id="programme" className="py-24 bg-impact-dark">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6" data-aos="fade-up">
                <div>
                    <span className="text-impact-orange font-bold uppercase tracking-widest text-sm mb-2 block">Le Contenu</span>
                    <h2 className="text-4xl font-display font-bold uppercase">6 Modules de <br/>Transformation</h2>
                </div>
                <div className="text-right hidden md:block">
                    <p className="text-gray-400 text-sm max-w-xs">Chaque module est conçu pour créer un déclic immédiat chez le participant.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MODULES.map((module, index) => (
                    <article 
                        key={module.id} 
                        className="bg-black p-8 group hover:bg-impact-dark transition-all duration-300 border-t-2 border-transparent hover:border-impact-orange" 
                        data-aos="fade-up" 
                        data-aos-delay={index * 100}
                    >
                        <span className="text-5xl font-display font-bold text-white/5 group-hover:text-impact-orange/20 transition-colors mb-4 block">
                            {module.id < 10 ? `0${module.id}` : module.id}
                        </span>
                        <h3 className="text-xl font-display font-bold text-white uppercase mb-3">{module.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{module.description}</p>
                    </article>
                ))}
            </div>
            
            <div className="mt-12 p-6 border border-impact-orange/30 bg-impact-orange/5 text-center rounded">
                <p className="text-gray-300 font-medium flex items-center justify-center gap-2">
                    <Video className="text-impact-orange w-5 h-5" /> 
                    Pédagogie 100% expérientielle : Mises en situation filmées & Feedbacks précis.
                </p>
            </div>
        </div>
    </section>
  );
};

export default Programme;