import React from 'react';

const Hero: React.FC = () => {
  return (
    <header className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden bg-impact-black">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-gradient-radial from-impact-orange/10 to-transparent opacity-50 pointer-events-none"></div>
        
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Text Side */}
            <div data-aos="fade-right" data-aos-duration="1000" className="order-2 lg:order-1 text-center lg:text-left">
                <div className="inline-block border-l-4 border-impact-orange pl-4 mb-6">
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm sm:text-base">Coaching Individuel Executive 1:1 • 60 Jours</p>
                </div>
                
                <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl uppercase leading-[0.9] mb-8 text-white">
                    Prendre la parole en public avec <span className="text-impact-orange">aisance et impact en 60 jours</span>
                </h1>
                
                <p className="text-base md:text-lg text-gray-300 mb-8 max-w-lg leading-relaxed border-l border-white/10 pl-6 mx-auto lg:mx-0 text-left">
                    Développez une parole claire et incarnée, alignée avec votre rôle, pour affirmer votre leadership et votre niveau d’exposition.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <a href="#contact" className="bg-impact-orange text-black font-display font-bold uppercase text-lg px-12 py-4 hover:bg-white transition-all duration-300 text-center shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                        Réserver mon diagnostic
                    </a>
                </div>
            </div>

            {/* Image Side */}
            <div className="relative h-[400px] sm:h-[500px] lg:h-[650px] order-1 lg:order-2" data-aos="fade-left" data-aos-duration="1200">
                <div className="absolute -inset-4 bg-impact-orange/10 blur-3xl rounded-full opacity-30"></div>
                <div className="relative h-full w-full bg-impact-dark rounded-sm overflow-hidden border border-white/5 shadow-2xl">
                    <img 
                      src="https://i.ibb.co/wNcrfZYD/Photo-formation-2-BPS-du-13-et-14-Novembre-2025.jpg" 
                      alt="Formation IMPACT - Ibbombo Osseby" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-impact-black to-transparent"></div>
                </div>
                
                {/* Floating Badge */}
                <div className="absolute -bottom-4 lg:-bottom-6 -left-4 lg:-left-6 bg-black border border-impact-orange p-4 lg:p-6 shadow-2xl z-20 max-w-[200px] lg:max-w-xs">
                    <div className="text-2xl lg:text-4xl font-display font-bold text-white mb-1">1:1</div>
                    <div className="text-[10px] lg:text-sm text-gray-400 uppercase tracking-wider font-bold">Accompagnement Signature & Premium</div>
                </div>
                
                {/* Decorative Element */}
                <div className="absolute -top-4 -right-4 w-24 h-24 border-r-2 border-t-2 border-impact-orange/30 -z-10 hidden sm:block"></div>
            </div>
        </div>
    </header>
  );
};

export default Hero;