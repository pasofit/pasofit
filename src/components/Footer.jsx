import { Twitter, Instagram, Linkedin, Activity } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-2xl mb-6">
              <Activity className="text-paso-green" size={28} />
              PasoFit
            </div>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              Transformando la salud pública a través de recompensas digitales y gamificación del fitness.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-paso-blue transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-paso-green transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Compañía</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Acerca de nosotros</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Carreras</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Inversores</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Prensa</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Producto</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Cómo funciona</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Recompensas</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Premium</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Para Empresas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Términos de servicio</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Privacidad</a></li>
              <li><a href="#" className="text-slate-400 hover:text-paso-green transition-colors text-sm">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} PasoFit Technologies. Todos los derechos reservados.
          </p>
          <div className="text-slate-500 text-sm flex gap-6">
            <span>Hecho con ♥ en México</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
