import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Coins, 
  Check, 
  ChevronRight,
  Sparkles,
  Ticket
} from 'lucide-react';

const generateMockCode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'PF-';
  for (let i = 0; i < 8; i++) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return code;
};

const getNowId = () => Date.now();

const DashboardStore = ({ user, onRedeem }) => {
  const [successReward, setSuccessReward] = useState(null);
  const [generatedCode, setGeneratedCode] = useState('');

  const rewards = [
    {
      id: 'nike_20',
      title: '20% Descuento en Nike',
      description: 'Cupón de descuento válido en toda la tienda online de Nike. Sin mínimo de compra.',
      cost: 150,
      partner: 'Nike',
      category: 'Ropa y Calzado',
      imageUrl: '/nike_reward.png',
      iconColor: 'text-orange-400'
    },
    {
      id: 'spotify_1m',
      title: '1 Mes Spotify Premium',
      description: 'Suscripción Premium individual de Spotify. Escucha música sin anuncios y sin conexión.',
      cost: 300,
      partner: 'Spotify',
      category: 'Entretenimiento',
      imageUrl: '/spotify_reward.png',
      iconColor: 'text-emerald-400'
    },
    {
      id: 'fitbit_gift',
      title: 'Tarjeta de Regalo Decathlon $200',
      description: 'Monedero electrónico de $200 MXN para compras en tiendas Decathlon México.',
      cost: 500,
      partner: 'Decathlon',
      category: 'Equipamiento',
      imageUrl: '/decathlon_reward.png',
      iconColor: 'text-blue-400'
    },
    {
      id: 'pasofit_prem',
      title: 'PasoFit Premium Anual',
      description: 'Desbloquea estadísticas avanzadas, personalización de mapas e insignias doradas por un año.',
      cost: 1000,
      partner: 'PasoFit',
      category: 'App Premium',
      imageUrl: '/premium_reward.png',
      iconColor: 'text-purple-400'
    }
  ];

  const handleRedeem = (reward) => {
    const currentCoins = user.pasoCoins || 0;
    if (currentCoins < reward.cost) {
      alert(`No tienes suficientes PasoCoins. Te faltan ${reward.cost - currentCoins} PasoCoins.`);
      return;
    }

    if (window.confirm(`¿Quieres canjear "${reward.title}" por ${reward.cost} PasoCoins?`)) {
      const code = generateMockCode();

      const updatedUser = {
        ...user,
        pasoCoins: currentCoins - reward.cost,
        redeemedRewards: [
          ...(user.redeemedRewards || []),
          {
            id: getNowId(),
            rewardId: reward.id,
            title: reward.title,
            partner: reward.partner,
            code,
            date: new Date().toLocaleDateString()
          }
        ]
      };

      setGeneratedCode(code);
      setSuccessReward(reward);
      onRedeem(updatedUser);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header & Balance */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Tienda de Recompensas</h1>
          <p className="text-slate-400 mt-1">Canjea las PasoCoins ganadas con tu sudor por increíbles premios y descuentos.</p>
        </div>

        {/* Balance Card */}
        <div className="bg-paso-green/10 border border-paso-green/20 rounded-3xl p-5 flex items-center justify-between gap-6 self-start md:self-auto min-w-[200px] shadow-[0_4px_20px_rgba(34,197,94,0.05)]">
          <div className="space-y-1">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Saldo Disponible</span>
            <span className="text-2xl font-black text-paso-green">{user.pasoCoins || 0}</span>
            <span className="text-[10px] text-slate-400 font-semibold block uppercase">PasoCoins (PC)</span>
          </div>
          <div className="w-12 h-12 bg-paso-green/20 rounded-2xl flex items-center justify-center text-paso-green animate-pulse">
            <Coins size={26} />
          </div>
        </div>
      </div>

      {/* Rewards Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {rewards.map((reward) => {
          const isAffordable = (user.pasoCoins || 0) >= reward.cost;
          
          return (
            <div 
              key={reward.id}
              className="glass-card rounded-3xl border border-white/5 overflow-hidden flex flex-col justify-between group hover:border-white/10 transition-all duration-300"
            >
              {/* Top background image with gradient overlay */}
              <div className="h-44 relative overflow-hidden border-b border-white/5">
                <img 
                  src={reward.imageUrl} 
                  alt={reward.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <span className="bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-slate-300 border border-white/5">
                    {reward.category}
                  </span>
                  
                  <div className="flex items-center gap-1 bg-paso-green text-slate-950 px-3.5 py-1.5 rounded-full text-xs font-black shadow-lg">
                    <Coins size={14} />
                    <span>{reward.cost} PC</span>
                  </div>
                </div>
              </div>

              {/* Reward info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{reward.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{reward.description}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-semibold">Ofrecido por: <strong className="text-white">{reward.partner}</strong></span>
                  
                  <motion.button
                    whileHover={{ scale: isAffordable ? 1.05 : 1 }}
                    whileTap={{ scale: isAffordable ? 0.95 : 1 }}
                    onClick={() => handleRedeem(reward)}
                    disabled={!isAffordable}
                    className={`
                      px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all
                      ${isAffordable 
                        ? 'bg-paso-green text-slate-950 hover:bg-green-400 shadow-[0_4px_15px_rgba(34,197,94,0.2)]' 
                        : 'bg-white/5 text-slate-500 border border-white/5 cursor-not-allowed'}
                    `}
                  >
                    <span>Canjear</span>
                    <ChevronRight size={14} />
                  </motion.button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Redeemed rewards history list */}
      {user.redeemedRewards && user.redeemedRewards.length > 0 && (
        <div className="space-y-4 pt-6 border-t border-white/5">
          <div className="flex items-center gap-2 text-slate-300">
            <Ticket size={20} />
            <h3 className="font-bold text-lg">Tus Cupones Canjeados</h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {user.redeemedRewards.map((item) => (
              <div key={item.id} className="glass-card rounded-2xl p-4 border border-white/5 flex justify-between items-center">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-white">{item.title}</h4>
                  <p className="text-[10px] text-slate-400">Canjeado el {item.date}</p>
                  <div className="flex items-center gap-1.5 mt-2 bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1 w-fit select-all font-mono text-xs text-paso-green">
                    <span>{item.code}</span>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-xl bg-paso-green/10 text-paso-green flex items-center justify-center">
                  <Check size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Success Redeemed Modal */}
      <AnimatePresence>
        {successReward && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setSuccessReward(null)}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card w-full max-w-sm rounded-3xl border border-white/10 p-6 relative text-center text-white z-10"
            >
              <div className="w-16 h-16 bg-paso-green/20 rounded-full flex items-center justify-center mx-auto mb-4 text-paso-green animate-bounce">
                <Sparkles size={32} />
              </div>

              <h3 className="text-xl font-bold text-white mb-2">¡Canje Exitoso!</h3>
              <p className="text-slate-300 text-xs leading-relaxed mb-6">
                Has adquirido con éxito <strong>{successReward.title}</strong> por <strong>{successReward.cost} PasoCoins</strong>.
              </p>

              <div className="bg-slate-900 border border-white/10 rounded-2xl p-4 mb-6">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Tu código de cupón</span>
                <span className="text-xl font-mono font-black text-paso-green tracking-wider select-all">{generatedCode}</span>
                <p className="text-[10px] text-slate-400 mt-2">Cópialo y úsalo al pagar en el sitio de {successReward.partner}.</p>
              </div>

              <button
                onClick={() => setSuccessReward(null)}
                className="w-full bg-paso-green text-slate-950 font-bold py-3 rounded-xl hover:bg-green-400 transition-colors shadow-lg"
              >
                Cerrar y ver cupones
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DashboardStore;
