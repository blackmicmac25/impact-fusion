import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative min-h-screen flex items-center pt-24 pb-40 overflow-hidden bg-impact-black text-white">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-radial from-impact-orange/5 to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div data-aos="fade-right" data-aos-duration="1000" className="text-center lg:text-left">
                <div className="inline-block border-l-4 border-impact-orange pl-4 mb-8">
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Formation Intra-entreprise • 2 Jours</p>
                </div>
                
                <h1 className="font-display font-bold text-5xl md:text-7xl uppercase leading-[0.9] mb-8">
                    Prendre la parole en public avec <span className="text-impact-orange">aisance et impact.</span>
                </h1>
                
                <p className="text-lg text-gray-300 mb-10 max-w-lg leading-relaxed border-l border-white/10 pl-6 mx-auto lg:mx-0 text-left">
                    Pour que plus aucune prise de parole importante (réunion, comité, présentation client) ne soit gâchée par le trac, le flou ou un message peu convaincant.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <a href="#contact" className="bg-impact-orange text-black font-display font-bold uppercase text-lg px-10 py-5 hover:bg-white transition-all duration-300 text-center shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:scale-105">
                        Réserver un appel
                    </a>
                </div>
            </div>

            <div className="relative h-[650px] hidden lg:block" data-aos="fade-left" data-aos-duration="1200">
                <div className="absolute inset-0 bg-impact-dark rounded-sm overflow-hidden border border-white/10 shadow-2xl">
                    <img 
                      src="https://i.ibb.co/wNcrfZYD/Photo-formation-2-BPS-du-13-et-14-Novembre-2025.jpg" 
                      alt="Formation Prise de Parole" 
                      className="w-full h-full object-cover grayscale opacity-90 hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-impact-black/80 via-transparent to-transparent"></div>
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-impact-orange/50"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-impact-orange/50"></div>

                {/* Floating Badge */}
                <div className="absolute -bottom-10 -left-10 bg-black border border-impact-orange p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20 max-w-xs transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-5xl font-display font-bold text-white mb-1">+300</div>
                    <div className="text-sm text-gray-400 uppercase tracking-widest font-bold">Dirigeants & Managers formés</div>
                </div>
            </div>
        </div>
    </header>
  );
};

export default Hero;