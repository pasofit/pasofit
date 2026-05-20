import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, HeartPulse } from 'lucide-react';

const ProblemSection = () => {
  return (
    <section className="bg-slate-900 py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-500 font-medium text-sm mb-6 border border-red-500/20">
            <AlertCircle size={18} />
            <span>El problema actual</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">México enfrenta una <span className="text-red-500">crisis de obesidad</span></h2>
          <p className="text-slate-400 text-lg">
            La falta de motivación y el estilo de vida sedentario están afectando la salud de millones. 
            Hacer ejercicio a menudo se siente como una obligación sin recompensas inmediatas.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Stat Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-3xl p-8 border-t-4 border-t-red-500 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
              <TrendingUp size={100} className="text-red-500" />
            </div>
            <div className="text-5xl font-bold text-white mb-2">73%</div>
            <div className="text-xl font-semibold text-slate-200 mb-4">Adultos con sobrepeso</div>
            <p className="text-slate-400 text-sm">México ocupa uno de los primeros lugares a nivel mundial en obesidad adulta.</p>
          </motion.div>

          {/* Stat Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-3xl p-8 border-t-4 border-t-orange-500 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-110 transition-transform">
              <HeartPulse size={100} className="text-orange-500" />
            </div>
            <div className="text-5xl font-bold text-white mb-2">35%</div>
            <div className="text-xl font-semibold text-slate-200 mb-4">Sedentarismo</div>
            <p className="text-slate-400 text-sm">De la población no realiza la actividad física mínima recomendada por la OMS.</p>
          </motion.div>

          {/* Solution Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-gradient-to-br from-paso-green to-paso-blue rounded-3xl p-8 relative overflow-hidden text-white"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
            <h3 className="text-2xl font-bold mb-4">La solución: Motivación Inmediata</h3>
            <p className="text-white/90 mb-6 text-sm">
              Al conectar la actividad física con recompensas tangibles, transformamos la obligación en un hábito divertido y gratificante.
            </p>
            <div className="flex items-center gap-2 font-semibold">
              Conoce PasoFit <TrendingUp size={20} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
