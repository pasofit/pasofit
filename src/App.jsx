import { useState } from 'react';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import InteractiveCalculator from './components/InteractiveCalculator';
import BusinessModel from './components/BusinessModel';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import DownloadModal from './components/DownloadModal';
import LoginModal from './components/LoginModal';
import Dashboard from './components/Dashboard';

function App() {
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem('pasofit_current_user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      // Brindar 1500 PasoCoins iniciales para pruebas si no las tiene o tiene menos
      if (!parsed.pasoCoins || parsed.pasoCoins < 1500) {
        parsed.pasoCoins = 1500;
        localStorage.setItem('pasofit_current_user', JSON.stringify(parsed));
        
        // Sincronizar en la lista de usuarios
        const users = JSON.parse(localStorage.getItem('pasofit_users') || '[]');
        const index = users.findIndex(u => u.email === parsed.email);
        if (index !== -1) {
          users[index] = parsed;
          localStorage.setItem('pasofit_users', JSON.stringify(users));
        }
      }
      return parsed;
    }
    return null;
  });

  const [currentView, setCurrentView] = useState(() => {
    const storedUser = localStorage.getItem('pasofit_current_user');
    return storedUser ? 'dashboard' : 'landing';
  });

  const openDownloadModal = () => setIsDownloadModalOpen(true);
  const openLoginModal = () => setIsLoginModalOpen(true);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    if (window.confirm('¿Seguro que quieres cerrar sesión?')) {
      localStorage.removeItem('pasofit_current_user');
      setCurrentUser(null);
      setCurrentView('landing');
    }
  };

  const handleUpdateUser = (updatedUser) => {
    setCurrentUser(updatedUser);
  };

  // If logged in and in Dashboard view, render the dashboard instead of landing
  if (currentView === 'dashboard' && currentUser) {
    return (
      <Dashboard 
        user={currentUser} 
        onLogout={handleLogout} 
        onUpdateUser={handleUpdateUser} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white pt-20">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5 py-4">
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
          <div 
            onClick={() => setCurrentView('landing')} 
            className="flex items-center gap-2 text-white font-bold text-xl cursor-pointer hover:opacity-90"
          >
            <span className="text-paso-green text-2xl">⛁</span> PasoFit
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#how-it-works" className="hover:text-paso-green transition-colors">Cómo funciona</a>
            <a href="#benefits" className="hover:text-paso-green transition-colors">Recompensas</a>
            <a href="#business-model" className="hover:text-paso-green transition-colors">Inversores</a>
          </div>
          
          <div className="flex items-center gap-3">
            {currentUser ? (
              <>
                <button 
                  onClick={() => setCurrentView('dashboard')}
                  className="bg-paso-green text-slate-950 text-sm font-bold px-5 py-2 rounded-full hover:bg-green-400 transition-colors"
                >
                  Panel de Control
                </button>
                <button 
                  onClick={handleLogout}
                  className="text-xs font-semibold text-slate-400 hover:text-red-400 transition-colors"
                >
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={openLoginModal}
                  className="text-slate-300 hover:text-white text-sm font-semibold px-4 py-2 hover:bg-white/5 rounded-xl transition-all"
                >
                  Iniciar Sesión
                </button>
                <button 
                  onClick={openDownloadModal}
                  className="bg-paso-green text-slate-950 text-sm font-bold px-5 py-2 rounded-full hover:bg-green-400 transition-colors"
                >
                  Descargar App
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <HeroSection onDownloadClick={openDownloadModal} />
        <ProblemSection />
        <HowItWorks />
        <Benefits />
        <InteractiveCalculator onDownloadClick={openDownloadModal} />
        <BusinessModel />
        <Testimonials />
        <CTA onDownloadClick={openDownloadModal} />
      </main>

      <Footer />

      {/* Modals */}
      <DownloadModal isOpen={isDownloadModalOpen} onClose={() => setIsDownloadModalOpen(false)} />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLoginSuccess={handleLoginSuccess} />
    </div>
  );
}

export default App;
