import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Ricardo M.",
    role: "Empresário, Jardins",
    content: "O Studio Briefing Test superou todas as expectativas. A sofisticação e o cuidado com cada detalhe na nossa cobertura nos Jardins foram excepcionais. Uma verdadeira obra de arte habitável."
  },
  {
    name: "Helena S.",
    role: "Diretora Executiva, Itaim Bibi",
    content: "Profissionalismo ímpar e um bom gosto indiscutível. O projeto de interiores transformou nosso apartamento em um oásis de luxo no meio de São Paulo. Recomendo de olhos fechados."
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-slate-900 text-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">A Palavra de Quem <span className="text-[#D4AF37]">Confia</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">O reconhecimento de nossa excelência através da experiência de quem vivencia nossos projetos diariamente.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((test, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-slate-800/50 p-10 border border-slate-700/50 relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-xl text-slate-300 mb-8 italic leading-relaxed font-light">"{test.content}"</p>
              <div>
                <h4 className="font-semibold text-white text-lg">{test.name}</h4>
                <span className="text-slate-400 text-sm">{test.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
