import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const waLink = "https://wa.me/5511999999999";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#D4AF37] flex items-center justify-center text-slate-950 font-serif font-bold text-xl">
            L
          </div>
          <span className={`font-serif text-xl font-semibold tracking-wide ${isScrolled ? 'text-white' : 'text-white'}`}>
            LUMINA <span className="text-[#D4AF37]">STUDIO</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#projetos" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Projetos</a>
          <a href="#expertise" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Expertise</a>
          <a href="#depoimentos" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Clientes</a>
          <Button variant="premium" onClick={() => window.open(waLink, '_blank')}>
            Agendar Consultoria
          </Button>
        </nav>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-slate-950 border-t border-slate-800 p-6 flex flex-col gap-6 shadow-xl"
          >
            <a href="#projetos" className="text-lg font-medium text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Projetos</a>
            <a href="#expertise" className="text-lg font-medium text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Expertise</a>
            <a href="#depoimentos" className="text-lg font-medium text-slate-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Clientes</a>
            <Button variant="premium" className="w-full" onClick={() => window.open(waLink, '_blank')}>
              Agendar Consultoria
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
