import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  Trophy, 
  Target, 
  Weight, 
  Save, 
  Award,
  Lock,
  Mail,
  CheckCircle2
} from 'lucide-react';

const DashboardProfile = ({ user, onUpdateProfile }) => {
  const [username, setUsername] = useState(user.username || '');
  const [dailyGoal, setDailyGoal] = useState(user.dailyGoal || 10000);
  const [weight, setWeight] = useState(user.weight || 70);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaveSuccess(false);

    const updatedUser = {
      ...user,
      username,
      dailyGoal: parseInt(dailyGoal, 10),
      weight: parseFloat(weight)
    };

    onUpdateProfile(updatedUser);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Determine badge unlocked status
  const totalRoutes = user.routes ? user.routes.length : 0;
  const maxSingleRouteSteps = user.routes && user.routes.length > 0 
    ? Math.max(...user.routes.map(r => r.steps)) 
    : 0;
  const currentCoins = user.pasoCoins || 0;

  const badges = [
    {
      id: 'first_step',
      name: 'Primer Paso',
      description: 'Guarda tu primer recorrido en la plataforma.',
      unlocked: totalRoutes >= 1,
      icon: <Award size={28} />,
      color: 'from-blue-500/20 to-cyan-500/20 text-cyan-400'
    },
    {
      id: 'golden_walker',
      name: 'Caminante Dorado',
      description: 'Completa un recorrido con más de 10,000 pasos.',
      unlocked: maxSingleRouteSteps >= 10000 || (totalRoutes === 0 && 4250 >= 10000), // Check if any route meets this
      icon: <Trophy size={28} />,
      color: 'from-amber-500/20 to-yellow-500/20 text-amber-400'
    },
    {
      id: 'coin_saver',
      name: 'Ahorrador Experto',
      description: 'Acumula más de 200 PasoCoins en tu balance.',
      unlocked: currentCoins >= 200,
      icon: <Award size={28} />,
      color: 'from-emerald-500/20 to-green-500/20 text-emerald-400'
    },
    {
      id: 'explorer',
      name: 'Explorador de Rutas',
      description: 'Guarda 3 o más recorridos diferentes.',
      unlocked: totalRoutes >= 3,
      icon: <Award size={28} />,
      color: 'from-purple-500/20 to-indigo-500/20 text-purple-400'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Ajustes del Perfil</h1>
        <p className="text-slate-400 mt-1">Configura tus metas corporales, objetivos diarios de pasos e insignias.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Settings Form */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 border border-white/5">
          <div className="flex items-center gap-2 text-white mb-6">
            <Settings size={20} className="text-paso-green" />
            <h3 className="font-bold text-lg">Información Personal</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {saveSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl bg-paso-green/10 border border-paso-green/20 text-paso-green text-xs font-bold flex items-center gap-2"
              >
                <CheckCircle2 size={16} />
                <span>¡Perfil guardado con éxito! Tus metas han sido actualizadas.</span>
              </motion.div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              {/* Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Nombre de Usuario</label>
                <div className="relative">
                  <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                  />
                </div>
              </div>

              {/* Email (Read Only) */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400">Correo Electrónico (No editable)</label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    disabled
                    value={user.email}
                    className="w-full bg-slate-950 border border-white/5 text-slate-500 rounded-xl py-2.5 pl-10 pr-4 text-sm cursor-not-allowed"
                  />
                  <Lock size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                </div>
              </div>

              {/* Daily Goal */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Meta Diaria de Pasos</label>
                <div className="relative">
                  <Target size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <select
                    value={dailyGoal}
                    onChange={(e) => setDailyGoal(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-paso-green transition-colors appearance-none"
                  >
                    <option value="5000" className="bg-slate-950 text-white">5,000 pasos</option>
                    <option value="8000" className="bg-slate-950 text-white">8,000 pasos</option>
                    <option value="10000" className="bg-slate-950 text-white">10,000 pasos (Recomendado)</option>
                    <option value="12000" className="bg-slate-950 text-white">12,000 pasos</option>
                    <option value="15000" className="bg-slate-950 text-white">15,000 pasos</option>
                  </select>
                </div>
              </div>

              {/* Weight */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Peso Corporal (kg)</label>
                <div className="relative">
                  <Weight size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="number"
                    required
                    min="30"
                    max="200"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-slate-900/50 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-paso-green transition-colors"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-semibold">kg</span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="bg-paso-green text-slate-950 font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(34,197,94,0.2)] ml-auto"
            >
              <Save size={16} />
              <span>Guardar Cambios</span>
            </motion.button>
          </form>
        </div>

        {/* Achievements / Badges Panel */}
        <div className="lg:col-span-1 glass-card rounded-3xl p-6 border border-white/5 flex flex-col">
          <div className="flex items-center gap-2 text-white mb-6">
            <Trophy size={20} className="text-paso-green" />
            <h3 className="font-bold text-lg">Insignias Logradas</h3>
          </div>

          <div className="space-y-4 flex-1">
            {badges.map((badge) => (
              <div 
                key={badge.id} 
                className={`
                  flex items-center gap-3.5 p-3 rounded-2xl border transition-all duration-300
                  ${badge.unlocked 
                    ? 'bg-slate-900/80 border-white/10' 
                    : 'bg-slate-950/20 border-white/5 opacity-40'}
                `}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center shrink-0 ${badge.color}`}>
                  {badge.icon}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">{badge.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">{badge.description}</p>
                  <span className={`text-[9px] font-bold block mt-1 uppercase ${badge.unlocked ? 'text-paso-green' : 'text-slate-500'}`}>
                    {badge.unlocked ? '🏆 Desbloqueado' : '🔒 Bloqueado'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardProfile;
