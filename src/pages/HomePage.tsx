import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Mic, Target, TrendingUp, Users, ArrowRight,  
    Star, Award, Lightbulb, Briefcase, CheckCircle, ChevronRight
} from 'lucide-react';

// --- CONFIGURATION & ASSETS ---
const IMAGES = {
    hero: "https://i.ibb.co/zTRMx1pq/Ibbo.png",
    conference: "https://i.ibb.co/RGdQWXCF/1699862777114.jpg",
    coaching: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop",
    workshop: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
    mic_detail: "https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?q=80&w=1000&auto=format&fit=crop",
};

const DATA = {
    offres: {
        coaching: [
            { name: "Coaching Dirigeant", price: "Sur Devis", desc: "Incarnez votre vision et fédérez vos équipes." },
            { name: "Préparation Keynote", price: "Sur Devis", desc: "Pour vos enjeux stratégiques (AG, TEDx, Investisseurs)." },
            { name: "Media Training", price: "Sur Devis", desc: "Maîtrisez votre image face aux journalistes et caméras." },
            { name: "Mentorat Leadership", price: "Sur Devis", desc: "Accompagnement long terme pour développer votre charisme." },
        ],
        formations: [
            { name: "Masterclass IMPACT", price: "Intra/Inter", desc: "Les fondamentaux de la prise de parole influente." },
            { name: "Storytelling Business", price: "Atelier", desc: "L'art de raconter pour convaincre." },
            { name: "Communication de Crise", price: "Formation", desc: "Garder le cap et rassurer en période de turbulence." },
            { name: "Pitch Commercial", price: "Training", desc: "Transformer vos prospects en clients en 3 minutes." },
        ],
        conferences: [
            { name: "Le Pouvoir des Mots", price: "Keynote", desc: "Comment le langage façonne la réalité de l'entreprise." },
            { name: "Leadership & Authenticité", price: "Keynote", desc: "Oser être soi-même pour mieux diriger." },
            { name: "L'Éloquence au service du Management", price: "Conférence", desc: "Inspirer l'engagement par la parole." },
        ]
    },
    steps: [
        { day: "01", title: "Diagnostic", dish: "Analyse complète de votre style oratoire actuel, de vos forces et de vos points de blocage.", tags: ["Audit", "Vidéo"] },
        { day: "02", title: "Stratégie", dish: "Définition de votre message clé (Core Message) et structuration de votre discours.", tags: ["Alignement", "Vision"] },
        { day: "03", title: "Incarnation", dish: "Travail sur le non-verbal : posture, voix, regard, gestion du stress et ancrage.", tags: ["Body Language", "Voix"] },
        { day: "04", title: "Rhéthorique", dish: "Techniques d'influence, figures de style et storytelling pour captiver l'auditoire.", tags: ["Persuasion", "Mots"] },
        { day: "05", title: "Mise en Situation", dish: "Entraînement intensif en conditions réelles avec feedback immédiat.", tags: ["Pratique", "Vidéo"] },
        { day: "06", title: "Transformation", dish: "Bilan final. Vous ne parlez plus, vous impactez. Votre leadership est révélé.", tags: ["Résultat", "Leadership"], isBrunch: true },
    ],
    gallery: [
        { src: IMAGES.hero, alt: "Conférence Leadership", caption: "Inspirer les foules" },
        { src: IMAGES.workshop, alt: "Formation équipe", caption: "Cohésion d'équipe" },
        { src: IMAGES.mic_detail, alt: "Microphone scène", caption: "Prise de parole" },
        { src: IMAGES.coaching, alt: "Coaching individuel", caption: "Accompagnement Sur-Mesure" },
    ]
};

const ImageWithFallback = ({ src, alt, className, style, priority = false }: any) => {
    return (
        <img 
            src={src} 
            alt={alt} 
            className={`${className} bg-impact-gray`}
            style={style} 
            loading={priority ? "eager" : "lazy"}
        />
    );
};

const SectionTitle = ({ subtitle, title, light = false }: { subtitle: string, title: string, light?: boolean }) => (
    <div className="text-center mb-12 md:mb-16 px-4">
        <span className={`font-bold tracking-widest text-xs md:text-sm uppercase text-impact-orange`}>
            {subtitle}
        </span>
        <h2 className={`text-4xl md:text-6xl font-display uppercase mt-2 ${light ? 'text-white' : 'text-impact-black'}`}>
            {title}
        </h2>
    </div>
);

export default function HomePage() {
    return (
        <main className="bg-impact-black">
            <Hero />
            <Concept />
            <AboutMethod />
            <Services />
            <Process />
            <Gallery />
            {/* CTA Final or other sections from index.tsx */}
        </main>
    );
}

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-32 bg-impact-black text-white">
            <div className="absolute top-0 right-0 w-3/4 h-full bg-impact-dark skew-x-12 translate-x-32 z-0"></div>
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <div className="space-y-8 text-center md:text-left">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="inline-flex items-center space-x-2 text-impact-orange border border-impact-orange px-4 py-1 bg-impact-orange/5"
                    >
                         <Star className="w-4 h-4 fill-current" />
                         <span className="text-xs font-bold uppercase tracking-widest">Coaching de Dirigeants & Leaders</span>
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl sm:text-6xl md:text-8xl font-display font-normal leading-[0.9] uppercase"
                    >
                        Révélez votre <br />
                        <span className="text-impact-orange">Leadership</span>
                    </motion.h1>
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative pl-0 md:pl-6 border-l-0 md:border-l-4 border-impact-orange md:max-w-lg mx-auto md:mx-0"
                    >
                        <p className="text-lg md:text-xl text-gray-300 font-light">
                            Prendre la parole en public, ce n’est pas simplement parler.
                            C’est <span className="text-white font-bold">influencer</span>, <span className="text-white font-bold">inspirer</span> et incarner son message avec <span className="text-white font-bold">authenticité</span>.
                        </p>
                    </motion.div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <button className="bg-impact-orange text-black px-8 py-4 font-display text-xl uppercase tracking-wider hover:bg-white transition-all flex items-center justify-center group shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                            Explorer la Méthode <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
                <div className="relative flex justify-center items-center mt-8 md:mt-0">
                     <motion.div 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative w-full max-w-md aspect-[4/5] overflow-hidden shadow-2xl z-20 border-b-8 border-r-8 border-impact-orange"
                    >
                        <ImageWithFallback 
                            src={IMAGES.hero} 
                            alt="Coach en conférence" 
                            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            priority={true}
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const Concept = () => {
    const features = [
        { icon: <Mic className="w-8 h-8" />, title: "Présence", desc: "Développer une présence oratoire impactante et charismatique sur scène." },
        { icon: <Award className="w-8 h-8" />, title: "Leadership", desc: "Renforcer votre posture de leader par une communication alignée." },
        { icon: <Target className="w-8 h-8" />, title: "Influence", desc: "Transformer chaque prise de parole en moment d'influence stratégique." },
        { icon: <CheckCircle className="w-8 h-8" />, title: "Clarté", desc: "Structurer vos idées pour qu'elles soient comprises et retenues." }
    ];
    return (
        <section className="py-20 bg-impact-dark relative border-t border-white/5">
             <div className="container mx-auto px-4">
                <SectionTitle subtitle="Vision" title="La méthode IMPACT" light={true} />
                <div className="max-w-3xl mx-auto text-center mb-16 px-4">
                     <p className="text-xl text-gray-400 font-light leading-relaxed">
                        J’ai développé la méthode IMPACT, une approche globale et structurée qui permet de transformer chaque prise de parole en un véritable levier d'influence.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((f, i) => (
                        <div key={i} className="bg-black p-8 border-b-4 border-impact-orange shadow-lg group hover:bg-white/5 transition-colors">
                            <div className="text-impact-orange mb-6 group-hover:scale-110 transition-transform duration-300">
                                {f.icon}
                            </div>
                            <h3 className="text-2xl font-display mb-3 text-white uppercase">{f.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const AboutMethod = () => (
    <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1">
                    <span className="text-impact-orange font-bold tracking-widest uppercase text-sm mb-2 block">Approche Exclusive</span>
                    <h2 className="text-5xl md:text-7xl font-display text-black mb-8 leading-[0.9] uppercase">
                        IMPACT <br/><span className="text-impact-orange">En Action</span>
                    </h2>
                    <div className="space-y-8 mb-10 text-black">
                        <div className="flex items-start">
                            <span className="bg-black text-white p-2 mt-1"><Lightbulb size={20} /></span>
                            <div className="ml-4">
                                <h4 className="font-display text-2xl uppercase">Audace</h4>
                                <p className="text-gray-600">Osez prendre votre place et sortir du cadre conventionnel.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <span className="bg-black text-white p-2 mt-1"><TrendingUp size={20} /></span>
                            <div className="ml-4">
                                <h4 className="font-display text-2xl uppercase">Performance</h4>
                                <p className="text-gray-600">Des outils concrets pour maximiser votre impact immédiatement.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="order-1 md:order-2 relative">
                    <div className="absolute inset-0 bg-impact-orange translate-x-4 translate-y-4 z-0"></div>
                    <div className="relative z-10 aspect-[4/5] border-4 border-black">
                        <ImageWithFallback src={IMAGES.conference} alt="Méthode Impact" className="w-full h-full object-cover grayscale" />
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Services = () => {
    const [activeTab, setActiveTab] = useState<'coaching' | 'formations' | 'conferences'>('coaching');
    return (
        <section className="py-24 bg-impact-black text-white">
            <div className="container mx-auto px-4">
                <SectionTitle subtitle="Expertise" title="Nos Solutions" light={true} />
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                        {[
                            { id: 'coaching', label: 'Coaching', path: '/coaching' },
                            { id: 'formations', label: 'Formations', path: '/formation' },
                            { id: 'conferences', label: 'Conférences', path: '#' }
                        ].map((t) => (
                            <Link
                                key={t.id}
                                to={t.path}
                                onMouseEnter={() => setActiveTab(t.id as any)}
                                className={`px-8 py-6 text-xl font-display uppercase tracking-widest border transition-all text-center flex items-center justify-center ${
                                    activeTab === t.id ? 'bg-impact-orange border-impact-orange text-black' : 'bg-transparent border-white/10 text-gray-400 hover:border-impact-orange hover:text-impact-orange'
                                }`}
                            >
                                {t.label}
                            </Link>
                        ))}
                    </div>
                    <div className="bg-impact-dark p-8 md:p-12 border border-white/10 relative">
                        <div className="absolute top-0 left-0 w-2 h-full bg-impact-orange"></div>
                        <div className="grid md:grid-cols-2 gap-10">
                            {DATA.offres[activeTab].map((item, i) => (
                                <div key={i} className="border-b border-white/10 pb-4">
                                    <h4 className="font-display text-2xl uppercase text-white">{item.name}</h4>
                                    <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                        
                        <div className="mt-12 flex justify-center md:justify-start">
                            <Link 
                                to={activeTab === 'coaching' ? '/coaching' : activeTab === 'formations' ? '/formation' : '#'} 
                                className={`bg-impact-orange text-black px-8 py-4 font-display text-xl uppercase tracking-wider hover:bg-white transition-all flex items-center group ${activeTab === 'conferences' ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {activeTab === 'conferences' ? 'Bientôt disponible' : `Découvrir ${activeTab === 'coaching' ? 'le Coaching' : 'la Formation'}`}
                                {activeTab !== 'conferences' && <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};


const Process = () => {
    const [activeStep, setActiveStep] = useState(0);
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <SectionTitle subtitle="Méthodologie" title="Votre Transformation" />
                <div className="max-w-5xl mx-auto">
                    <div className="flex space-x-4 overflow-x-auto pb-6 no-scrollbar">
                        {DATA.steps.map((step, index) => (
                            <button key={index} onClick={() => setActiveStep(index)} className={`flex-shrink-0 px-6 py-4 font-display text-2xl border-b-4 ${activeStep === index ? 'border-impact-orange text-black' : 'border-transparent text-gray-300'}`}>
                                Etape {step.day}
                            </button>
                        ))}
                    </div>
                    <div className="bg-gray-50 p-8 md:p-16 border-l-8 border-impact-orange shadow-2xl mt-8">
                        <h3 className="text-4xl md:text-6xl font-display text-black uppercase mb-4">{DATA.steps[activeStep].title}</h3>
                        <p className="text-xl text-gray-600 font-light">{DATA.steps[activeStep].dish}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Gallery = () => (
    <section className="py-24 bg-impact-black text-white">
        <div className="container mx-auto px-4">
            <SectionTitle subtitle="Galerie" title="Impact Visuel" light={true} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {DATA.gallery.map((img, i) => (
                    <div key={i} className="aspect-square relative group overflow-hidden border-2 border-white/10">
                        <img src={img.src} alt={img.alt} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                        <div className="absolute inset-0 bg-impact-orange/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                            <p className="text-black font-display text-center uppercase text-sm">{img.caption}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);
