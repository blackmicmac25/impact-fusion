import React from 'react';
import { Quote } from 'lucide-react';

const Trainer: React.FC = () => {
  return (
    <section id="formateur" className="py-0 bg-black overflow-hidden">
        <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row bg-impact-dark border border-white/5 mb-24 shadow-2xl">
                {/* Image side */}
                <div className="lg:w-2/5 relative min-h-[400px]">
                    <img 
                      src="https://i.ibb.co/RGdQWXCF/1699862777114.jpg" 
                      alt="Ibbombo Osseby" 
                      className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 hover:opacity-100 transition-opacity duration-500"
                    />
                    {/* Overlay name */}
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black via-black/80 to-transparent p-8">
                        <h3 className="text-white font-display font-bold text-3xl uppercase">Ibbombo Osseby</h3>
                        <p className="text-impact-orange font-medium text-sm uppercase tracking-widest">Formateur & Coach</p>
                    </div>
                </div>
                
                {/* Content side */}
                <div className="lg:w-3/5 p-10 lg:p-16 flex flex-col justify-center">
                    <Quote className="w-12 h-12 text-white/10 mb-6" />
                    <h4 className="text-xl font-display font-bold text-white mb-6 uppercase">
                        "La prise de parole est le reflet de qui l’on est, de son corps et du message que l’on porte."
                    </h4>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        Parcours en commerce et management, Ibbombo allie une forte expérience de la communication au service de la performance. Formé à l’intelligence émotionnelle et aux soft skills, il a accompagné plus de 300 dirigeants et managers.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-300 mb-8">
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-impact-orange rounded-full"></span>
                            Pédagogie Humaine
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-impact-orange rounded-full"></span>
                            Orientée Résultats
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-impact-orange rounded-full"></span>
                            Bienveillance Exigeante
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-impact-orange rounded-full"></span>
                            Expertise Terrain
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Trainer;