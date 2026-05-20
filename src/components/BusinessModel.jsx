import { motion } from 'framer-motion';
import { BarChart3, Store, Crown, Megaphone } from 'lucide-react';

const businessModels = [
  {
    icon: <Megaphone size={28} />,
    title: "Publicidad de Marcas",
    description: "Marcas deportivas y de salud pagan por visibilidad en nuestra app y patrocinan retos específicos.",
  },
  {
    icon: <Store size={28} />,
    title: "Convenios con Gimnasios",
    description: "Comisiones por derivar usuarios a centros de entrenamiento asociados usando PasoCoins.",
  },
  {
    icon: <Crown size={28} />,
    title: "Membresía Premium",
    description: "Suscripción mensual para multiplicar ganancias, acceder a analíticas avanzadas y recompensas exclusivas.",
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Datos Agregados",
    description: "Monetización de datos de movilidad poblacional anonimizados para planificación urbana y de salud pública.",
  }
];

const BusinessModel = () => {
  return (
    <section id="business-model" className="bg-slate-950 py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Pitch Deck Style Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-blue-400 font-medium text-sm">
              <BarChart3 size={18} />
              <span>Modelo de Negocio</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white leading-tight">
              Un ecosistema <span className="text-gradient">rentable</span> y escalable
            </h2>
            
            <p className="text-slate-400 text-lg mb-8">
              PasoFit no solo es bueno para la salud de los usuarios, es un modelo de negocio sólido. Conectamos a marcas de bienestar con una audiencia altamente motivada y segmentada.
            </p>

            <div className="flex gap-4">
              <button 
                onClick={() => alert("El Pitch Deck de PasoFit se encuentra en fase de actualización para la ronda Semilla (Seed). Estará disponible para descarga directa muy pronto. ¡Gracias por tu interés!")}
                className="bg-white text-slate-950 font-bold px-6 py-3 rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
              >
                Ver Pitch Deck
              </button>
              <button 
                onClick={() => window.location.href = "mailto:inversores@pasofit.com?subject=Inter%C3%A9s%20en%20PasoFit%20-%20Ronda%20Inversi%C3%B3n"}
                className="glass text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
              >
                Contacto Inversores
              </button>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {businessModels.map((model, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl hover:bg-white/5 transition-colors border border-white/10"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-paso-blue/20 to-paso-green/20 flex items-center justify-center text-white mb-4 border border-white/5">
                  {model.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{model.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {model.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default BusinessModel;
