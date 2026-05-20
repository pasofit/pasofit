import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, ArrowRight } from 'lucide-react';

const InteractiveCalculator = ({ onDownloadClick }) => {
  const [steps, setSteps] = useState(5000);
  const coins = (steps / 1000) * 10;

  const handleSliderChange = (e) => {
    setSteps(parseInt(e.target.value));
  };

  const maxSteps = 20000;
  const progressPercentage = (steps / maxSteps) * 100;

  return (
    <section id="calculator" className="bg-slate-950 py-24 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-paso-green/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto glass-card rounded-[40px] p-8 md:p-12 border border-white/10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Calculator size={200} />
          </div>

          <div className="text-center mb-10 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Calcula tus ganancias</h2>
            <p className="text-slate-400 text-lg">Descubre cuántas PasoCoins puedes ganar según tu nivel de actividad diaria.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            {/* Input Section */}
            <div>
              <label className="block text-slate-300 font-medium mb-4 text-lg">
                ¿Cuántos pasos caminas al día?
              </label>
              
              <div className="text-5xl font-bold text-white mb-6 font-mono">
                {steps.toLocaleString()} <span className="text-xl text-slate-500 font-sans">pasos</span>
              </div>

              <div className="relative w-full h-4 bg-slate-800 rounded-full mb-8">
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-paso-blue to-paso-green rounded-full"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
                <input 
                  type="range" 
                  min="0" 
                  max={maxSteps} 
                  step="500"
                  value={steps} 
                  onChange={handleSliderChange}
                  className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                />
                {/* Thumb styling visually via an overlay element tracking progress */}
                <div 
                  className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-[0_0_10px_rgba(34,197,94,0.8)] pointer-events-none transition-all duration-75"
                  style={{ left: `calc(${progressPercentage}% - 12px)` }}
                ></div>
              </div>

              <div className="flex justify-between text-sm text-slate-500 font-medium">
                <span>Sedentario (2k)</span>
                <span>Activo (10k)</span>
                <span>Atleta (20k)</span>
              </div>
            </div>

            {/* Output Section */}
            <div className="bg-slate-900/80 rounded-3xl p-8 border border-slate-700/50 text-center">
              <div className="text-slate-400 font-medium mb-2 uppercase tracking-wider text-sm">Tu recompensa diaria</div>
              
              <div className="flex justify-center items-center gap-3 mb-4">
                <span className="text-yellow-400 text-5xl leading-none">⛁</span>
                <motion.div 
                  key={coins}
                  initial={{ scale: 0.8, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500"
                >
                  {coins.toFixed(0)}
                </motion.div>
              </div>
              
              <div className="text-white font-medium text-xl mb-6">PasoCoins</div>
              
              <div className="w-full h-px bg-slate-800 mb-6"></div>
              
              <div className="text-sm text-slate-400 mb-6">
                En un mes ganarías <strong className="text-white">{(coins * 30).toLocaleString()} PasoCoins</strong>.
              </div>

              <button 
                onClick={onDownloadClick}
                className="w-full bg-white text-slate-950 font-bold py-3 rounded-xl hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
              >
                Empezar a ganar <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteractiveCalculator;
