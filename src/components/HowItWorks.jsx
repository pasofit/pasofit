import { motion } from 'framer-motion';
import { Footprints, Smartphone, Coins, Gift } from 'lucide-react';

const steps = [
  {
    icon: <Footprints size={32} />,
    title: "Caminas o entrenas",
    description: "Cada paso cuenta. Sal a caminar, corre en el parque o haz ejercicio en tu casa.",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: <Smartphone size={32} />,
    title: "La app registra",
    description: "Nuestra tecnología sincroniza tu actividad automáticamente sin agotar tu batería.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: <Coins size={32} />,
    title: "Ganas PasoCoins",
    description: "Tus pasos se convierten en monedas virtuales al instante en tu billetera digital.",
    color: "from-yellow-400 to-orange-500"
  },
  {
    icon: <Gift size={32} />,
    title: "Canjeas premios",
    description: "Usa tus PasoCoins para obtener descuentos, productos, membresías y más.",
    color: "from-paso-green to-emerald-500"
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-slate-950 py-24 relative">
      {/* Background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-paso-blue/10 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            ¿Cómo funciona <span className="text-gradient">PasoFit</span>?
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Un sistema simple, transparente y diseñado para mantenerte en movimiento.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connection Line for Desktop */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-500 via-yellow-500 to-paso-green opacity-20 rounded-full"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative text-center group"
            >
              <div className="mb-6 relative inline-block">
                {/* Number Badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-slate-300 z-20">
                  {index + 1}
                </div>
                
                {/* Icon Container */}
                <div className="w-24 h-24 mx-auto rounded-2xl glass-card flex items-center justify-center relative z-10 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>
                  <div className="text-white group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Visual Coins Simulation */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 glass-card p-6 md:p-8 rounded-3xl max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 border border-white/5 bg-white/[0.02]"
        >
          <div className="text-center md:text-left">
            <div className="text-sm text-slate-400 uppercase tracking-wider font-semibold mb-2">Simulación en vivo</div>
            <div className="text-3xl font-bold text-white">Mira cómo crecen tus ganancias</div>
          </div>
          
          <div className="flex items-center gap-6 bg-slate-900 px-8 py-4 rounded-2xl border border-slate-800">
            <Footprints className="text-paso-blue animate-bounce" size={24} />
            <div className="text-slate-300 font-mono text-xl">10,000</div>
            <div className="h-8 w-px bg-slate-700"></div>
            <div className="text-yellow-400 text-2xl">⛁</div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-paso-green font-mono text-2xl font-bold"
            >
              100 PC
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
