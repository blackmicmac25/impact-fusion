import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Logo = () => (
    <div className="flex items-center gap-2">
        <span className="text-2xl md:text-3xl font-display text-white uppercase tracking-wider">LA MÉTHODE</span>
        <div className="bg-impact-orange text-black font-display text-2xl md:text-3xl px-2 pt-1 pb-0 transform -rotate-2 marker-box">
            IMPACT
        </div>
    </div>
);

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobileSubmenuOpen, setIsMobileSubmenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const location = useLocation();
    
    const navLinks = [
        { path: '/', label: "La Méthode" },
        { 
            label: "Nos Solutions", 
            submenu: [
                { path: '/coaching', label: "Le Coaching" },
                { path: '/formation', label: "La Formation" },
            ]
        },
    ];

    useEffect(() => {
        setIsOpen(false);
        setIsMobileSubmenuOpen(false);
        setActiveDropdown(null);
    }, [location.pathname]);

    return (
        <>
            {/* Desktop Navbar */}
            <nav className="hidden md:block fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10 h-24 transition-all duration-300">
                <div className="container mx-auto px-6 h-full flex justify-between items-center">
                    <Link to="/" className="cursor-pointer">
                        <Logo />
                    </Link>

                    <div className="flex items-center space-x-8">
                        {navLinks.map(link => (
                            <div 
                                key={link.label}
                                className="relative group"
                                onMouseEnter={() => link.submenu && setActiveDropdown(link.label)}
                                onMouseLeave={() => setActiveDropdown(null)}
                            >
                                {link.path ? (
                                    <Link 
                                        to={link.path} 
                                        className={`text-xs font-bold uppercase tracking-widest transition-colors ${
                                            location.pathname === link.path ? 'text-impact-orange' : 'text-gray-300 hover:text-impact-orange'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                ) : (
                                    <button 
                                        className={`flex items-center gap-1 text-xs font-bold uppercase tracking-widest transition-colors ${
                                            link.submenu?.some(sub => location.pathname === sub.path) ? 'text-impact-orange' : 'text-gray-300 hover:text-impact-orange'
                                        }`}
                                    >
                                        {link.label}
                                        <ChevronDown size={14} className={`transition-transform duration-300 ${activeDropdown === link.label ? 'rotate-180' : ''}`} />
                                    </button>
                                )}

                                {link.submenu && (
                                    <AnimatePresence>
                                        {activeDropdown === link.label && (
                                            <motion.div 
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className="absolute top-full left-0 mt-2 w-48 bg-black border border-white/10 shadow-2xl py-2"
                                            >
                                                {link.submenu.map(subItem => (
                                                    <Link
                                                        key={subItem.path}
                                                        to={subItem.path}
                                                        className={`block px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${
                                                            location.pathname === subItem.path ? 'text-impact-orange' : 'text-gray-300 hover:text-impact-orange hover:bg-white/5'
                                                        }`}
                                                    >
                                                        {subItem.label}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                )}
                            </div>
                        ))}
                        <Link to="/contact" className="bg-impact-orange text-black px-6 py-3 font-display text-lg uppercase tracking-wider hover:bg-white hover:text-black transition-all transform hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                            Réserver un appel
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Mobile Navbar */}
            <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10 h-20 shadow-sm flex items-center justify-between px-6">
                 <Link to="/" className="cursor-pointer scale-75 origin-left">
                    <Logo />
                 </Link>
                 <button onClick={() => setIsOpen(true)} className="text-white p-2">
                    <MenuIcon size={28} />
                 </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black flex flex-col"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-white/10 h-20">
                            <div className="scale-75 origin-left"><Logo /></div>
                            <button onClick={() => setIsOpen(false)} className="p-2 text-white hover:bg-white/10">
                                <X size={28} />
                            </button>
                        </div>
                        <div className="flex flex-col items-center justify-center flex-1 space-y-8 p-6 overflow-y-auto">
                             {navLinks.map(link => (
                                <div key={link.label} className="w-full flex flex-col items-center">
                                    {link.path ? (
                                        <Link 
                                            to={link.path} 
                                            onClick={() => setIsOpen(false)}
                                            className={`text-3xl font-display uppercase transition-colors ${
                                                location.pathname === link.path ? 'text-impact-orange' : 'text-white hover:text-impact-orange'
                                            }`}
                                        >
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <div className="w-full flex flex-col items-center">
                                            <button 
                                                onClick={() => setIsMobileSubmenuOpen(!isMobileSubmenuOpen)}
                                                className={`text-3xl font-display uppercase flex items-center gap-2 transition-colors ${
                                                    link.submenu?.some(sub => location.pathname === sub.path) ? 'text-impact-orange' : 'text-white'
                                                }`}
                                            >
                                                {link.label}
                                                <ChevronDown size={24} className={`transition-transform ${isMobileSubmenuOpen ? 'rotate-180' : ''}`} />
                                            </button>
                                            <AnimatePresence>
                                                {isMobileSubmenuOpen && (
                                                    <motion.div 
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className="overflow-hidden flex flex-col items-center space-y-4 mt-4"
                                                    >
                                                        {link.submenu?.map(subItem => (
                                                            <Link
                                                                key={subItem.path}
                                                                to={subItem.path}
                                                                onClick={() => setIsOpen(false)}
                                                                className={`text-xl font-display uppercase transition-colors ${
                                                                    location.pathname === subItem.path ? 'text-impact-orange' : 'text-gray-400'
                                                                }`}
                                                            >
                                                                {subItem.label}
                                                            </Link>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}
                                </div>
                            ))}
                             <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-impact-orange text-black px-8 py-4 font-display text-xl uppercase tracking-wider mt-4">
                                Réserver un appel
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

