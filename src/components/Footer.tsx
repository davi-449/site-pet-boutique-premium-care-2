import { Button } from './ui/button';

export default function Footer() {
  const waLink = "https://wa.me/5511999999999";

  return (
    <footer className="bg-slate-950 pt-24 pb-12 border-t border-slate-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
              Pronto para elevar o seu <span className="text-[#D4AF37]">padrão de viver</span>?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-md">
              Agende uma consultoria exclusiva com os arquitetos do Studio Briefing Test em São Paulo e dê o primeiro passo para a realização do seu projeto dos sonhos.
            </p>
            <Button size="lg" variant="premium" onClick={() => window.open(waLink, '_blank')}>
              Falar pelo WhatsApp
            </Button>
          </div>
          <div className="hidden md:flex justify-end">
            <div className="w-64 h-64 border border-slate-800 flex items-center justify-center p-4">
              <div className="w-full h-full border border-slate-700 flex items-center justify-center">
                <div className="w-16 h-16 bg-[#D4AF37] flex items-center justify-center text-slate-950 font-serif font-bold text-3xl">
                  L
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-900 text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Studio Briefing Test. Todos os direitos reservados.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
