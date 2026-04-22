import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../../constants/formation-constants';

const FAQ: React.FC = () => {
  return (
    <section className="py-20 bg-impact-dark border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl">
             <div className="text-center mb-12">
                <h2 className="text-2xl font-display font-bold uppercase text-white">Questions Fréquentes</h2>
            </div>
            
            <div className="space-y-4">
                {FAQ_ITEMS.map((item, index) => (
                    <details key={index} className="group bg-black border border-white/10 p-4 cursor-pointer open:border-impact-orange transition-colors">
                        <summary className="flex justify-between items-center font-bold text-white uppercase list-none">
                            {item.question}
                            <span className="text-impact-orange group-open:rotate-180 transition-transform">
                                <ChevronDown className="w-5 h-5" />
                            </span>
                        </summary>
                        <p className="text-gray-400 text-sm mt-4 leading-relaxed animate-[sweep_0.3s_ease-in-out]">
                            {item.answer}
                        </p>
                    </details>
                ))}
            </div>
        </div>
        
        <style>{`
          details > summary::-webkit-details-marker {
              display: none;
          }
          @keyframes sweep {
              0%    {opacity: 0; transform: translateY(-10px)}
              100%  {opacity: 1; transform: translateY(0)}
          }
        `}</style>
    </section>
  );
};

export default FAQ;