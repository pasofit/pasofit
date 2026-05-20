import { motion } from 'framer-motion';
import { 
  Footprints, 
  Flame, 
  Milestone, 
  Clock, 
  Trophy, 
  TrendingUp, 
  ArrowRight,
  Target
} from 'lucide-react';

const DashboardOverview = ({ user, setActiveTab }) => {
  const dailyGoal = user.dailyGoal || 10000;
  
  // Calculate stats from user's routes or default mocks
  const totalSavedSteps = user.routes ? user.routes.reduce((acc, r) => acc + r.steps, 0) : 0;
  const todaySteps = totalSavedSteps > 0 ? user.routes[user.routes.length - 1].steps : 4250; // Mock default if empty
  const todayDistance = totalSavedSteps > 0 
    ? parseFloat(user.routes[user.routes.length - 1].distance.toFixed(2)) 
    : 3.1; // km
  const todayCalories = totalSavedSteps > 0 
    ? Math.round(user.routes[user.routes.length - 1].calories) 
    : 185; // kcal
  const todayMinutes = totalSavedSteps > 0 
    ? Math.round(user.routes[user.routes.length - 1].duration / 60) 
    : 35; // mins

  const stepProgress = Math.min((todaySteps / dailyGoal) * 100, 100);

  // SVG Progress Ring calculations
  const radius = 80;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (stepProgress / 100) * circumference;

  // Mock weekly steps data for the chart
  const weeklySteps = [
    { day: 'Lun', steps: 7800, active: false },
    { day: 'Mar', steps: 9400, active: false },
    { day: 'Mié', steps: 6100, active: false },
    { day: 'Jue', steps: 11200, active: false },
    { day: 'Vie', steps: 8500, active: false },
    { day: 'Sáb', steps: todaySteps, active: true }, // Today
    { day: 'Dom', steps: 0, active: false }
  ];

  const maxSteps = Math.max(...weeklySteps.map(w => w.steps), dailyGoal);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">¡Hola, {user.username}! 👋</h1>
          <p className="text-slate-400 mt-1">Tu cuerpo fue hecho para moverse. ¡Hagamos que cuente hoy!</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setActiveTab('mapa')}
          className="bg-paso-green text-slate-950 px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(34,197,94,0.3)] self-start md:self-auto"
        >
          <span>Iniciar Nueva Ruta</span>
          <ArrowRight size={18} />
        </motion.button>
      </div>

      {/* Main Grid: Circle Progress & Metrics */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Progress Ring Card */}
        <div className="lg:col-span-1 glass-card rounded-3xl p-6 border border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-paso-green/5 rounded-full blur-3xl -z-10 group-hover:bg-paso-green/10 transition-colors" />
          
          <h3 className="text-sm font-semibold text-slate-400 mb-6 uppercase tracking-wider">Progreso Diario</h3>
          
          {/* Progress Ring */}
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background ring */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-slate-800"
                strokeWidth={strokeWidth}
                fill="transparent"
              />
              {/* Foreground ring */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                className="stroke-paso-green transition-all duration-1000 ease-out"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <Footprints className="text-paso-green mb-1" size={28} />
              <span className="text-2xl font-black">{todaySteps.toLocaleString()}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Meta: {dailyGoal.toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 bg-paso-green/10 text-paso-green px-3.5 py-1.5 rounded-full text-xs font-bold border border-paso-green/20">
            <Target size={14} />
            <span>{Math.round(stepProgress)}% Completado</span>
          </div>
        </div>

        {/* Core Stats Metrics Cards */}
        <div className="lg:col-span-2 grid md:grid-cols-3 gap-6">
          {/* Distance */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400">
                <Milestone size={24} />
              </div>
              <span className="text-xs text-slate-400 font-medium">Kilómetros</span>
            </div>
            <div className="mt-8">
              <h4 className="text-3xl font-extrabold text-white">{todayDistance} <span className="text-sm font-normal text-slate-400">km</span></h4>
              <p className="text-xs text-slate-400 mt-1">Distancia estimada recorrida</p>
            </div>
          </div>

          {/* Calories */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-400">
                <Flame size={24} />
              </div>
              <span className="text-xs text-slate-400 font-medium">Calorías</span>
            </div>
            <div className="mt-8">
              <h4 className="text-3xl font-extrabold text-white">{todayCalories} <span className="text-sm font-normal text-slate-400">kcal</span></h4>
              <p className="text-xs text-slate-400 mt-1">Energía activa quemada</p>
            </div>
          </div>

          {/* Time */}
          <div className="glass-card rounded-3xl p-6 border border-white/5 flex flex-col justify-between hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-400">
                <Clock size={24} />
              </div>
              <span className="text-xs text-slate-400 font-medium">Minutos Activos</span>
            </div>
            <div className="mt-8">
              <h4 className="text-3xl font-extrabold text-white">{todayMinutes} <span className="text-sm font-normal text-slate-400">min</span></h4>
              <p className="text-xs text-slate-400 mt-1">Duración total de caminata</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Chart & Daily Challenge */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Weekly Chart */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6 border border-white/5 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="text-paso-green" size={20} />
              <h3 className="font-bold text-white">Actividad Semanal</h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">Últimos 7 días</span>
          </div>

          {/* SVG/CSS Bar Chart */}
          <div className="flex-1 flex items-end justify-between gap-2 pt-8 h-48">
            {weeklySteps.map((w, index) => {
              const barHeight = (w.steps / maxSteps) * 100;
              const isGoalMet = w.steps >= dailyGoal;
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer">
                  {/* Tooltip */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 border border-white/10 rounded-lg px-2 py-1 absolute mb-20 text-[10px] pointer-events-none z-10">
                    <span className="font-bold text-white">{w.steps.toLocaleString()}</span> pasos
                  </div>
                  
                  {/* Bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${barHeight || 4}%` }}
                    transition={{ duration: 0.8, delay: index * 0.05 }}
                    className={`w-full rounded-t-lg transition-all ${
                      w.active 
                        ? 'bg-gradient-to-t from-paso-blue to-paso-green' 
                        : isGoalMet 
                          ? 'bg-paso-green/80 group-hover:bg-paso-green' 
                          : 'bg-white/15 group-hover:bg-white/30'
                    }`}
                  />
                  
                  {/* Label */}
                  <span className={`text-xs mt-3 font-semibold ${w.active ? 'text-paso-green' : 'text-slate-400'}`}>
                    {w.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Challenge Card */}
        <div className="lg:col-span-1 bg-gradient-to-br from-slate-900 to-slate-950 border border-paso-green/20 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-paso-green/10 rounded-full blur-2xl group-hover:bg-paso-green/20 transition-colors" />
          
          <div>
            <div className="w-10 h-10 rounded-xl bg-paso-green/20 text-paso-green flex items-center justify-center mb-4">
              <Trophy size={20} />
            </div>
            <h3 className="text-lg font-bold text-white">Desafío del Día</h3>
            <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">
              Completa una caminata de al menos <strong>5,000 pasos</strong> usando el registro GPS en vivo hoy y obtén un bono de <strong>50 PasoCoins</strong> extra.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-semibold">Progreso del desafío</span>
              <span className="text-paso-green font-bold">{Math.min(todaySteps, 5000).toLocaleString()} / 5,000 pasos</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-paso-green h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min((todaySteps / 5000) * 100, 100)}%` }}
              />
            </div>
            {todaySteps >= 5000 && (
              <p className="text-paso-green text-xs font-bold text-center mt-1">🎉 ¡Desafío completado!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
