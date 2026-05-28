import { motion } from 'framer-motion';
import { Building2, Home, PaintBucket } from 'lucide-react';

const services = [
  {
    title: "Projetos Residenciais",
    description: "Concepção arquitetônica do zero para mansões e residências de alto padrão em São Paulo, focando em imponência e funcionalidade absoluta.",
    icon: Building2,
  },
  {
    title: "Design de Interiores Premium",
    description: "Curadoria de materiais nobres, iluminação cênica e mobiliário assinado para criar ambientes internos que transbordam elegância.",
    icon: Home,
  },
  {
    title: "Retrofit e Modernização",
    description: "Revitalização de imóveis clássicos, incorporando tecnologias smart-home e acabamentos contemporâneos sem perder a essência.",
    icon: PaintBucket,
  }
];

export default function Services() {
  return (
    <section id="expertise" className="py-24 md:py-32 bg-slate-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:mb-24 max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6"
          >
            Nossa <span className="text-[#D4AF37]">Expertise</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600"
          >
            No Studio Briefing Test, elevamos o padrão da arquitetura paulistana. Cada projeto é um manifesto de exclusividade, pensado meticulosamente para refletir o estilo de vida de nossos clientes.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="bg-white p-8 md:p-10 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-slate-900 flex items-center justify-center mb-8 group-hover:bg-[#D4AF37] transition-colors duration-300">
                <service.icon className="text-white w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
