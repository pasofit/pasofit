import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Carlos Rivera",
    role: "Usuario Activo",
    text: "Desde que uso PasoFit, camino todos los días. Antes me costaba mucho levantarme del sillón, pero ver mis PasoCoins aumentar me motiva muchísimo.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    name: "Ana Martínez",
    role: "Premium Member",
    text: "Ahora hacer ejercicio se siente divertido. Ya he canjeado mis PasoCoins por dos meses de gimnasio y ropa deportiva. ¡Es increíble!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=5"
  },
  {
    name: "Roberto Gómez",
    role: "Atleta Amateur",
    text: "Gano recompensas mientras mejoro mi salud. La aplicación es súper fácil de usar y la sincronización es perfecta, no gasta mi batería.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=8"
  }
];

const Testimonials = () => {
  return (
    <section className="bg-slate-900 py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-paso-blue/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-white">
            Historias de <span className="text-paso-green">éxito</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Miles de personas ya están transformando sus vidas (y sus billeteras) con PasoFit.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card p-8 rounded-3xl relative"
            >
              <div className="absolute top-6 right-6 text-white/5">
                <Quote size={60} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-slate-300 text-lg mb-8 relative z-10 leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-paso-green"
                />
                <div>
                  <div className="text-white font-bold">{testimonial.name}</div>
                  <div className="text-slate-400 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
