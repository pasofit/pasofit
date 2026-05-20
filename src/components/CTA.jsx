import { motion } from 'framer-motion';
import { Rocket, ArrowRight } from 'lucide-react';

const CTA = ({ onDownloadClick }) => {
  return (
    <section className="bg-slate-950 py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-paso-green to-paso-blue rounded-[40px] p-10 md:p-16 text-center relative overflow-hidden max-w-5xl mx-auto shadow-2xl shadow-paso-green/20"
        >
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-md border border-white/30 text-white"
            >
              <Rocket size={40} />
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Únete al cambio
            </h2>
            
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Sé parte de la revolución del fitness. Descarga la app para comenzar a ganar o invierte en el futuro de la salud.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={onDownloadClick}
                className="bg-white text-paso-blue font-bold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-slate-100 transition-colors shadow-lg cursor-pointer"
              >
                Descargar App Gratis <ArrowRight size={20} />
              </button>
              <a 
                href="#business-model"
                className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                Invierte en PasoFit
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
