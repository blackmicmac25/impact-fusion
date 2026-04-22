import React from 'react';

const logos = [
  { url: "https://i.ibb.co/tTLsWNwD/Oterra.png", alt: "Oterra" },
  { url: "https://i.ibb.co/k2N5Rczg/Isefac.png", alt: "Isefac" },
  { url: "https://i.ibb.co/KpPVmpyj/weriseup.png", alt: "We Rise Up" },
  { url: "https://i.ibb.co/dJcC53jh/vallee-de-l-heraurlt.png", alt: "Vallée de l'Hérault" },
  { url: "https://i.ibb.co/h1t5qRtx/Mentori.png", alt: "Mentori" },
  { url: "https://i.ibb.co/vnZdsck/Apprentis-d-auteuil.png", alt: "Apprentis d'Auteuil" },
  { url: "https://i.ibb.co/YFSLFqQr/Banque-Poupulaire.png", alt: "Banque Populaire" },
  { url: "https://i.ibb.co/4RBdBkCV/Covage.png", alt: "Covage" },
  { url: "https://i.ibb.co/F4fGjNf9/Nicollin.png", alt: "Nicollin" },
];

const Logos: React.FC = () => {
  return (
    <div className="bg-white py-8 overflow-hidden">
        <div className="container mx-auto px-6 mb-6 text-center">
            <p className="text-black font-display font-bold text-sm uppercase tracking-widest border-b-2 border-black inline-block pb-1">
                Ils font confiance à la méthode impact
            </p>
        </div>
        
        <div className="relative flex overflow-x-hidden group">
            {/* Premier jeu de logos */}
            <div className="flex animate-marquee whitespace-nowrap items-center">
                {logos.map((logo, index) => (
                    <div key={index} className="mx-8 w-48 h-24 flex items-center justify-center flex-shrink-0">
                        <img 
                            src={logo.url} 
                            alt={logo.alt} 
                            className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                ))}
            </div>

            {/* Second jeu de logos pour le défilement continu */}
            <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap items-center">
                {logos.map((logo, index) => (
                    <div key={`dup-${index}`} className="mx-8 w-48 h-24 flex items-center justify-center flex-shrink-0">
                        <img 
                            src={logo.url} 
                            alt={logo.alt} 
                            className="max-h-full max-w-full object-contain hover:scale-110 transition-transform duration-300"
                        />
                    </div>
                ))}
            </div>
        </div>

        <style>{`
            .animate-marquee {
                animation: marquee 40s linear infinite;
            }
            .animate-marquee2 {
                animation: marquee2 40s linear infinite;
            }
            @keyframes marquee {
                0% { transform: translateX(0%); }
                100% { transform: translateX(-100%); }
            }
            @keyframes marquee2 {
                0% { transform: translateX(100%); }
                100% { transform: translateX(0%); }
            }
        `}</style>
    </div>
  );
};

export default Logos;