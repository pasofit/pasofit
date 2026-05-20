import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Key, Eye, EyeOff, Shield } from 'lucide-react';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Initialize demo user if not exists
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('pasofit_users') || '[]');
    const demoExists = users.some(u => u.email === 'demo@pasofit.com');
    if (!demoExists) {
      users.push({
        email: 'demo@pasofit.com',
        username: 'Demo User',
        password: 'password123',
        pasoCoins: 500,
        routes: [],
        weight: 70, // kg
        dailyGoal: 10000
      });
      localStorage.setItem('pasofit_users', JSON.stringify(users));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    setTimeout(() => {
      try {
        const users = JSON.parse(localStorage.getItem('pasofit_users') || '[]');

        if (isRegister) {
          // Register Mode
          if (!email || !password || !username) {
            throw new Error('Por favor, llena todos los campos.');
          }
          if (password !== confirmPassword) {
            throw new Error('Las contraseñas no coinciden.');
          }
          if (password.length < 6) {
            throw new Error('La contraseña debe tener al menos 6 caracteres.');
          }
          if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            throw new Error('El correo electrónico ya está registrado.');
          }

          const newUser = {
            email: email.toLowerCase(),
            username,
            password,
            pasoCoins: 0,
            routes: [],
            weight: 70,
            dailyGoal: 8000
          };

          users.push(newUser);
          localStorage.setItem('pasofit_users', JSON.stringify(users));
          localStorage.setItem('pasofit_current_user', JSON.stringify(newUser));
          
          onLoginSuccess(newUser);
          onClose();
        } else {
          // Login Mode
          if (!email || !password) {
            throw new Error('Por favor, llena todos los campos.');
          }

          const user = users.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
          );

          if (!user) {
            throw new Error('Correo o contraseña incorrectos.');
          }

          localStorage.setItem('pasofit_current_user', JSON.stringify(user));
          onLoginSuccess(user);
          onClose();
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 1000); // 1s simulation loading
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="glass-card w-full max-w-md overflow-hidden rounded-3xl border border-white/10 relative p-8 text-white z-10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>

          {/* Logo / Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-paso-green/20 text-paso-green mb-3">
              <Shield size={28} />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {isRegister ? 'Crear una Cuenta' : 'Bienvenido a PasoFit'}
            </h3>
            <p className="text-slate-400 text-sm mt-1">
              {isRegister 
                ? 'Regístrate para comenzar a ganar por tus pasos.' 
                : 'Accede a tu panel y realiza el seguimiento de tus rutas.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center"
              >
                {error}
              </motion.div>
            )}

            {isRegister && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Nombre de Usuario</label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Tu nombre o apodo"
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Correo Electrónico</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ejemplo@correo.com"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Contraseña</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {isRegister && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Confirmar Contraseña</label>
                <div className="relative">
                  <Key size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                  />
                </div>
              </div>
            )}

            {!isRegister && (
              <div className="flex justify-between items-center text-xs text-slate-400 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" className="accent-paso-green rounded border-white/10" />
                  Recuérdame
                </label>
                <a href="#forgot" className="hover:text-paso-green transition-colors" onClick={(e) => e.preventDefault()}>
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-paso-green text-slate-950 font-bold py-3 rounded-xl hover:bg-green-400 disabled:bg-green-500/50 disabled:text-slate-950/70 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-[0_4px_20px_0_rgba(34,197,94,0.3)] hover:shadow-[0_4px_25px_0_rgba(34,197,94,0.5)]"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-slate-950" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Procesando...
                </>
              ) : isRegister ? (
                'Registrarse'
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>

          {/* Footer Demo Info */}
          {!isRegister && (
            <div className="mt-4 p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[11px] text-blue-300 text-center">
              💡 <strong>Cuenta Demo:</strong> demo@pasofit.com / password123
            </div>
          )}

          {/* Toggle Register/Login */}
          <div className="text-center mt-6 pt-4 border-t border-white/5 text-sm text-slate-400">
            {isRegister ? (
              <>
                ¿Ya tienes una cuenta?{' '}
                <button
                  onClick={() => {
                    setIsRegister(false);
                    setError('');
                  }}
                  className="text-paso-green hover:underline font-medium transition-all"
                >
                  Inicia sesión
                </button>
              </>
            ) : (
              <>
                ¿No tienes cuenta?{' '}
                <button
                  onClick={() => {
                    setIsRegister(true);
                    setError('');
                  }}
                  className="text-paso-green hover:underline font-medium transition-all"
                >
                  Regístrate ahora
                </button>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default LoginModal;
