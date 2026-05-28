import { Button } from './ui/button';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const waLink = "https://wa.me/5511999999999";

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-gradient-premium">
      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-slate-800/50 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 border border-[#D4AF37]/30 rounded-full bg-slate-900/50 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-xs font-medium text-slate-300 uppercase tracking-wider">A Referência em Arquitetura em São Paulo</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-[1.1] mb-6">
            A Essência do <span className="text-gradient-gold">Luxo</span> em Cada Detalhe
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed font-light">
            Transformamos espaços nobres em obras-primas atemporais. Atendimento sob medida para clientes exigentes que buscam exclusividade e sofisticação no Studio Briefing Test.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" variant="premium" className="group" onClick={() => window.open(waLink, '_blank')}>
              Iniciar Meu Projeto
              <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-slate-600 hover:bg-slate-800 hover:text-white" onClick={() => document.getElementById('expertise')?.scrollIntoView({ behavior: 'smooth' })}>
              Conhecer a Expertise
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative lg:h-[600px] hidden lg:block"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800 rounded-none border border-slate-700/50 shadow-2xl overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-600 via-transparent to-transparent" />
             <div className="text-center p-8 z-10">
               <div className="w-16 h-16 mx-auto bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 rotate-45">
                 <div className="w-8 h-8 border border-[#D4AF37]" />
               </div>
               <p className="font-serif text-2xl text-slate-300 italic">"Arquitetura é a arte de traduzir a alma no espaço."</p>
             </div>
          </div>
          {/* Decorative frame */}
          <div className="absolute -inset-4 border border-[#D4AF37]/20 -z-10 translate-x-4 translate-y-4" />
        </motion.div>
      </div>
    </section>
  );
}
