import { motion } from 'framer-motion';
import { Smartphone, Activity, ArrowRight, ChevronDown } from 'lucide-react';

const HeroSection = ({ onDownloadClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-20 pb-16">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-paso-green/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-paso-blue/30 rounded-full blur-[120px]" />
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-paso-green font-medium text-sm"
          >
            <Activity size={18} />
            <span>El futuro del fitness y recompensas</span>
          </motion.div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Convierte tus pasos en <span className="text-gradient">recompensas</span>
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-400 mb-10 max-w-2xl mx-auto lg:mx-0">
            PasoFit combate el sedentarismo motivándote a moverte. Camina, corre o haz ejercicio para ganar PasoCoins y canjéalas por premios reales, descuentos y más.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="#calculator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-paso-green text-slate-950 font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-green-400 transition-colors shadow-[0_0_20px_rgba(34,197,94,0.4)]"
            >
              Comienza ahora <ArrowRight size={20} />
            </motion.a>
            <motion.button
              onClick={onDownloadClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass text-white font-medium px-8 py-4 rounded-full flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              <Smartphone size={20} /> Descargar app
            </motion.button>
          </div>
        </motion.div>

        {/* Visual Content (Mockup/Floating elements) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative hidden lg:block h-[600px]"
        >
          {/* Main App Mockup Container */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[600px] glass-card rounded-[40px] border-8 border-slate-900 overflow-hidden shadow-2xl z-20">
            {/* iPhone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-3xl z-30"></div>
            
            {/* App UI Simulation */}
            <div className="bg-slate-950 w-full h-full p-6 pt-12 flex flex-col relative">
              <div className="absolute inset-0 bg-gradient-to-b from-paso-green/20 to-transparent opacity-50"></div>
              
              <div className="relative z-10 flex flex-col items-center mt-8">
                <div className="text-slate-400 text-sm mb-2">Pasos hoy</div>
                <div className="text-5xl font-bold text-white mb-8">8,432</div>
                
                {/* Circular Progress */}
                <div className="relative w-48 h-48 rounded-full border-4 border-slate-800 flex items-center justify-center mb-8">
                  <svg className="absolute inset-0 w-full h-full rotate-[-90deg]">
                    <circle cx="96" cy="96" r="90" fill="none" stroke="rgba(34,197,94,0.2)" strokeWidth="12" />
                    <circle cx="96" cy="96" r="90" fill="none" stroke="#22c55e" strokeWidth="12" strokeDasharray="565" strokeDashoffset="140" strokeLinecap="round" className="transition-all duration-1000 ease-out" />
                  </svg>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">84%</div>
                    <div className="text-xs text-paso-green">Meta: 10k</div>
                  </div>
                </div>

                <div className="w-full glass rounded-2xl p-4 flex justify-between items-center">
                  <div>
                    <div className="text-sm text-slate-400">PasoCoins</div>
                    <div className="text-xl font-bold text-paso-green flex items-center gap-1">
                      <span className="text-yellow-400 text-2xl leading-none">⛁</span> 84.3
                    </div>
                  </div>
                  <button className="bg-paso-blue text-white text-sm font-medium px-4 py-2 rounded-xl">
                    Canjear
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-0 glass-card p-4 rounded-2xl z-30 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-yellow-400/20 flex items-center justify-center text-yellow-400 text-xl">
              ⛁
            </div>
            <div>
              <div className="text-sm font-bold text-white">+10 PasoCoins</div>
              <div className="text-xs text-slate-400">Meta alcanzada</div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-32 left-0 glass-card p-4 rounded-2xl z-30 flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-paso-blue/20 flex items-center justify-center text-paso-blue">
              <Activity size={20} />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Racha de 5 días</div>
              <div className="text-xs text-slate-400">¡Sigue así!</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
