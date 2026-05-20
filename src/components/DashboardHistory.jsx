import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  History, 
  Footprints, 
  Flame, 
  Clock, 
  Calendar,
  ChevronDown,
  ChevronUp,
  Map,
  Trash2
} from 'lucide-react';

const EMPTY_ROUTES = [];

const DashboardHistory = ({ user, onUpdateUser }) => {
  const [selectedRouteId, setSelectedRouteId] = useState(null);
  const mapInstancesRef = useRef({});

  const routes = user.routes || EMPTY_ROUTES;

  const handleDeleteRoute = (routeId, e) => {
    e.stopPropagation(); // Evita expandir/colapsar al hacer clic en eliminar
    if (window.confirm('¿Estás seguro de que quieres eliminar esta ruta del historial?')) {
      const updatedRoutes = routes.filter(r => r.id !== routeId);
      const updatedUser = {
        ...user,
        routes: updatedRoutes
      };
      
      // Limpiar mapa si está abierto
      destroyMap(routeId);
      if (selectedRouteId === routeId) {
        setSelectedRouteId(null);
      }
      
      if (onUpdateUser) {
        onUpdateUser(updatedUser);
      }
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar todo tu historial de rutas? Esta acción no se puede deshacer y borrará permanentemente todos tus recorridos guardados.')) {
      // Clean up all maps
      Object.keys(mapInstancesRef.current).forEach(id => {
        destroyMap(id);
      });
      setSelectedRouteId(null);

      const updatedUser = {
        ...user,
        routes: []
      };

      if (onUpdateUser) {
        onUpdateUser(updatedUser);
      }
    }
  };

  const toggleRouteDetails = (routeId) => {
    if (selectedRouteId === routeId) {
      // Clean up previous map if closing
      destroyMap(routeId);
      setSelectedRouteId(null);
    } else {
      // Clean up currently open map first
      if (selectedRouteId) {
        destroyMap(selectedRouteId);
      }
      setSelectedRouteId(routeId);
    }
  };

  const destroyMap = (routeId) => {
    if (mapInstancesRef.current[routeId]) {
      mapInstancesRef.current[routeId].remove();
      delete mapInstancesRef.current[routeId];
    }
  };

  // Convert duration seconds to HH:MM:SS
  const formatTime = (secs) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const remainingSecs = secs % 60;
    const pad = (n) => n.toString().padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(remainingSecs)}`;
  };

  // Initialize mini-map when a route is expanded
  useEffect(() => {
    if (selectedRouteId) {
      const route = routes.find(r => r.id === selectedRouteId);
      if (route && route.path && route.path.length > 0) {
        const containerId = `history-map-${route.id}`;
        
        // Wait a tick for DOM to update and render the container
        setTimeout(() => {
          const container = document.getElementById(containerId);
          if (container && !mapInstancesRef.current[route.id]) {
            const map = L.map(containerId, {
              zoomControl: false,
              attributionControl: false
            });

            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
              maxZoom: 20
            }).addTo(map);

            const pathCoords = route.path;
            const polyline = L.polyline(pathCoords, {
              color: '#22c55e',
              weight: 4,
              opacity: 0.8
            }).addTo(map);

            // Zoom map to fit polyline bounds
            map.fitBounds(polyline.getBounds(), { padding: [20, 20] });

            // Add start and end circle markers
            const startPoint = pathCoords[0];
            const endPoint = pathCoords[pathCoords.length - 1];

            L.circleMarker(startPoint, {
              radius: 6,
              fillColor: '#3b82f6',
              color: '#fff',
              weight: 2,
              fillOpacity: 1
            }).addTo(map);

            L.circleMarker(endPoint, {
              radius: 6,
              fillColor: '#22c55e',
              color: '#fff',
              weight: 2,
              fillOpacity: 1
            }).addTo(map);

            mapInstancesRef.current[route.id] = map;
          }
        }, 100);
      }
    }

    const currentMapInstances = mapInstancesRef.current;
    return () => {
      // Clean up maps on route change or unmount
      Object.keys(currentMapInstances).forEach(id => {
        destroyMap(id);
      });
    };
  }, [selectedRouteId, routes]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Historial de Actividad</h1>
          <p className="text-slate-400 mt-1">Revisa tus rutas guardadas y tus estadísticas acumuladas en el mapa.</p>
        </div>
        {routes.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 hover:bg-red-500 hover:text-white text-red-400 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all w-fit shadow-lg shadow-red-500/5 duration-300"
          >
            <Trash2 size={14} />
            Eliminar todo el historial
          </button>
        )}
      </div>

      {routes.length === 0 ? (
        <div className="glass-card rounded-3xl p-12 border border-white/5 text-center max-w-xl mx-auto space-y-4">
          <div className="w-16 h-16 bg-slate-900 border border-white/5 rounded-2xl flex items-center justify-center mx-auto text-slate-500">
            <History size={32} />
          </div>
          <h3 className="text-xl font-bold">Aún no has registrado rutas</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Tu historial está vacío. Comienza tu primera caminata en la sección de <strong>Seguimiento</strong> para registrar tu recorrido, pasos y calorías aquí.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {routes.slice().reverse().map((route) => {
            const isExpanded = selectedRouteId === route.id;
            
            return (
              <div 
                key={route.id}
                className="glass-card rounded-3xl border border-white/5 overflow-hidden transition-all hover:border-white/10"
              >
                {/* Collapsible Header */}
                <div 
                  onClick={() => toggleRouteDetails(route.id)}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl bg-paso-green/10 text-paso-green flex items-center justify-center">
                      <Map size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base sm:text-lg">{route.name}</h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                        <Calendar size={12} />
                        <span>{route.date}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0">
                    <div className="flex items-center gap-8">
                      <div className="text-center sm:text-right">
                        <span className="text-[10px] text-slate-400 font-semibold block uppercase">Pasos</span>
                        <strong className="text-white text-sm sm:text-base font-extrabold">{route.steps.toLocaleString()}</strong>
                      </div>
                      <div className="text-center sm:text-right">
                        <span className="text-[10px] text-slate-400 font-semibold block uppercase">Distancia</span>
                        <strong className="text-white text-sm sm:text-base font-extrabold">{route.distance} km</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={(e) => handleDeleteRoute(route.id, e)}
                        className="text-slate-500 hover:text-red-400 p-2 rounded-xl hover:bg-red-500/10 transition-colors duration-200"
                        title="Eliminar Ruta"
                      >
                        <Trash2 size={18} />
                      </button>
                      <div className="text-slate-400">
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Collapsible Details Body */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      className="border-t border-white/5 overflow-hidden"
                    >
                      <div className="p-6 bg-slate-950/40 grid md:grid-cols-3 gap-6">
                        {/* Map Container */}
                        <div className="md:col-span-2 relative h-64 md:h-80 rounded-2xl overflow-hidden border border-white/5">
                          <div id={`history-map-${route.id}`} className="w-full h-full bg-slate-900" />
                        </div>

                        {/* Extra Stats */}
                        <div className="md:col-span-1 flex flex-col justify-center space-y-4">
                          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Resumen Detallado</h4>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex flex-col justify-center">
                              <div className="flex items-center gap-2 text-red-400 mb-1">
                                <Flame size={16} />
                                <span className="text-[10px] text-slate-400 font-semibold uppercase">Calorías</span>
                              </div>
                              <span className="text-lg font-bold text-white">{route.calories} kcal</span>
                            </div>

                            <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex flex-col justify-center">
                              <div className="flex items-center gap-2 text-yellow-400 mb-1">
                                <Clock size={16} />
                                <span className="text-[10px] text-slate-400 font-semibold uppercase">Duración</span>
                              </div>
                              <span className="text-lg font-bold text-white font-mono">{formatTime(route.duration)}</span>
                            </div>
                          </div>

                          <div className="bg-slate-900/60 p-4 rounded-2xl border border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-2 text-paso-green">
                              <Footprints size={18} />
                              <span className="text-[10px] text-slate-400 font-semibold uppercase">PasoCoins Ganados</span>
                            </div>
                            <span className="text-base font-extrabold text-paso-green">+{Math.max(1, Math.round(route.steps / 100))} PC</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DashboardHistory;
