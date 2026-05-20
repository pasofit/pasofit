import { motion } from 'framer-motion';
import { Target, Zap, Heart, Trophy, Gamepad2, Users } from 'lucide-react';

const benefits = [
  {
    icon: <Target size={24} />,
    title: "Crea hábitos saludables",
    description: "Construye una rutina sostenible que mejora tu calidad de vida a largo plazo.",
    color: "text-blue-400"
  },
  {
    icon: <Zap size={24} />,
    title: "Motiva a las personas",
    description: "Encuentra el impulso diario que necesitas gracias a recompensas inmediatas.",
    color: "text-yellow-400"
  },
  {
    icon: <Heart size={24} />,
    title: "Reduce la obesidad",
    description: "Combate el sedentarismo de manera activa y mejora tu salud cardiovascular.",
    color: "text-red-400"
  },
  {
    icon: <Trophy size={24} />,
    title: "Recompensa el esfuerzo",
    description: "Tu sudor vale. Obtén beneficios tangibles por cada meta que alcances.",
    color: "text-paso-green"
  },
  {
    icon: <Gamepad2 size={24} />,
    title: "Gamificación fitness",
    description: "Sube de nivel, desbloquea logros y compite amistosamente con tus amigos.",
    color: "text-purple-400"
  },
  {
    icon: <Users size={24} />,
    title: "Comunidad activa",
    description: "Únete a miles de personas que comparten tus mismos objetivos de bienestar.",
    color: "text-cyan-400"
  }
];

const Benefits = () => {
  return (
    <section id="benefits" className="bg-slate-900 py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
            Beneficios de usar PasoFit
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Más que una app para contar pasos, somos tu compañero integral de bienestar.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all group"
            >
              <div className={`w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 ${benefit.color} group-hover:scale-110 transition-transform`}>
                {benefit.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
