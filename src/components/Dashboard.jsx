import { useState } from 'react';
import { 
  LayoutDashboard, 
  Map, 
  History, 
  ShoppingBag, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Coins
} from 'lucide-react';
import DashboardOverview from './DashboardOverview';
import DashboardMap from './DashboardMap';
import DashboardHistory from './DashboardHistory';
import DashboardStore from './DashboardStore';
import DashboardProfile from './DashboardProfile';

const Dashboard = ({ user, onLogout, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState('resumen');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Update user in parent and localStorage
  const handleUserUpdate = (updatedUser) => {
    onUpdateUser(updatedUser);
    
    // Sync with users list
    const users = JSON.parse(localStorage.getItem('pasofit_users') || '[]');
    const index = users.findIndex(u => u.email === updatedUser.email);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem('pasofit_users', JSON.stringify(users));
    }
    localStorage.setItem('pasofit_current_user', JSON.stringify(updatedUser));
  };

  const menuItems = [
    { id: 'resumen', label: 'Resumen', icon: <LayoutDashboard size={20} /> },
    { id: 'mapa', label: 'Seguimiento', icon: <Map size={20} /> },
    { id: 'historial', label: 'Historial', icon: <History size={20} /> },
    { id: 'tienda', label: 'Recompensas', icon: <ShoppingBag size={20} /> },
    { id: 'perfil', label: 'Mi Perfil', icon: <User size={20} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'resumen':
        return <DashboardOverview user={user} setActiveTab={setActiveTab} />;
      case 'mapa':
        return <DashboardMap user={user} onSaveRoute={handleUserUpdate} />;
      case 'historial':
        return <DashboardHistory user={user} onUpdateUser={handleUserUpdate} />;
      case 'tienda':
        return <DashboardStore user={user} onRedeem={handleUserUpdate} />;
      case 'perfil':
        return <DashboardProfile user={user} onUpdateProfile={handleUserUpdate} />;
      default:
        return <DashboardOverview user={user} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row text-white">
      {/* Mobile Top Navbar */}
      <header className="md:hidden bg-slate-900/60 backdrop-blur-md border-b border-white/5 py-4 px-6 flex justify-between items-center fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span className="text-paso-green text-xl">⛁</span> PasoFit
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-paso-green/10 border border-paso-green/20 rounded-full px-3 py-1 text-xs font-semibold text-paso-green">
            <Coins size={14} />
            <span>{user.pasoCoins || 0} PC</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-white"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Sidebar (Desktop & Mobile Drawer) */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-slate-900/80 backdrop-blur-lg border-r border-white/5 p-6 flex flex-col justify-between
        transform transition-transform duration-300 md:relative md:transform-none
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div>
          {/* Sidebar Brand Logo */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 font-bold text-xl">
              <span className="text-paso-green text-2xl">⛁</span> PasoFit App
            </div>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* User Widget */}
          <div className="bg-white/5 rounded-2xl p-4 mb-6 border border-white/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-paso-blue/20 text-paso-blue flex items-center justify-center font-bold text-lg">
              {user.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="overflow-hidden">
              <h4 className="font-semibold text-sm truncate">{user.username}</h4>
              <p className="text-slate-400 text-xs truncate">{user.email}</p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all
                  ${activeTab === item.id 
                    ? 'bg-paso-green text-slate-950 shadow-[0_4px_15px_0_rgba(34,197,94,0.2)]' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'}
                `}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Footer actions inside Sidebar */}
        <div className="space-y-4">
          <div className="hidden md:flex items-center justify-between bg-paso-green/5 border border-paso-green/10 rounded-2xl p-3.5">
            <div className="flex items-center gap-2">
              <Coins className="text-paso-green" size={20} />
              <span className="text-xs text-slate-300">PasoCoins</span>
            </div>
            <span className="font-bold text-paso-green">{user.pasoCoins || 0}</span>
          </div>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={20} />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-y-auto pt-20 md:pt-0 pb-20 md:pb-0">
        <div className="flex-1 p-6 md:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900/80 backdrop-blur-lg border-t border-white/5 py-2 px-4 flex justify-around items-center z-40">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`
              flex flex-col items-center gap-1 py-1 px-3 rounded-lg transition-colors
              ${activeTab === item.id ? 'text-paso-green' : 'text-slate-400'}
            `}
          >
            {item.icon}
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Dashboard;
