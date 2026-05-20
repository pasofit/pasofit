import { motion, AnimatePresence } from 'framer-motion';
import { X, Smartphone, Download, Settings, CheckCircle2, AlertCircle } from 'lucide-react';

const DownloadModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10"
          >
            {/* Top Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-white/5 transition-colors z-20"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>

            {/* Modal Content */}
            <div className="p-6 md:p-8 pt-10">
              {/* Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-paso-green/20 to-paso-blue/20 rounded-2xl flex items-center justify-center text-paso-green mx-auto mb-4 border border-paso-green/20 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                  <Smartphone size={32} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  Obtén <span className="text-gradient">PasoFit</span>
                </h3>
                <p className="text-slate-400 text-sm md:text-base">
                  Descarga la aplicación y empieza a convertir tus pasos en recompensas hoy mismo.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4 mb-8">
                {/* APK Download Button */}
                <a
                  href="/pasofit.apk"
                  download="PasoFit.apk"
                  onClick={() => {
                    // Let's add a small toast/log
                    console.log('Descargando APK de PasoFit');
                  }}
                  className="w-full bg-paso-green text-slate-950 font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 hover:bg-green-400 transition-all shadow-[0_4px_20px_rgba(34,197,94,0.3)] hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Download size={22} />
                  Descargar APK Directo (Android)
                </a>

                {/* Subtitle or small note */}
                <div className="flex items-center justify-center gap-1.5 text-xs text-paso-green font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-paso-green animate-pulse"></span>
                  Versión actual v1.0.0 disponible para instalación inmediata
                </div>

                {/* App Stores mockups */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {/* Google Play (Disabled / Coming Soon) */}
                  <div className="relative group bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 flex items-center justify-center gap-2 cursor-not-allowed opacity-60">
                    <span className="text-lg">🤖</span>
                    <div className="text-left">
                      <div className="text-[10px] text-slate-500 uppercase leading-none font-semibold">Consíguelo en</div>
                      <div className="text-xs font-bold text-slate-300">Google Play</div>
                    </div>
                    <span className="absolute -top-2 right-2 bg-paso-blue/20 text-paso-blue text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-paso-blue/30 scale-90">
                      Pronto
                    </span>
                  </div>

                  {/* App Store (Disabled / Coming Soon) */}
                  <div className="relative group bg-slate-950/60 border border-slate-800/80 rounded-2xl p-3 flex items-center justify-center gap-2 cursor-not-allowed opacity-60">
                    <span className="text-lg">🍎</span>
                    <div className="text-left">
                      <div className="text-[10px] text-slate-500 uppercase leading-none font-semibold">Descarga en</div>
                      <div className="text-xs font-bold text-slate-300">App Store</div>
                    </div>
                    <span className="absolute -top-2 right-2 bg-paso-blue/20 text-paso-blue text-[9px] font-bold px-1.5 py-0.5 rounded-full border border-paso-blue/30 scale-90">
                      Pronto
                    </span>
                  </div>
                </div>
              </div>

              {/* Step-by-Step APK Installation Guide */}
              <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-white flex items-center gap-2 mb-4 border-b border-slate-800/80 pb-2">
                  <AlertCircle size={16} className="text-paso-blue" />
                  ¿Cómo instalar el archivo APK en tu celular?
                </h4>
                
                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0 mt-0.5">
                      1
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">Descarga el archivo APK</div>
                      <div className="text-[11px] text-slate-400">Presiona el botón verde superior. Tu navegador podría avisarte que es un archivo potencialmente dañino (esto es normal para cualquier APK fuera de la tienda oficial). Acepta la descarga.</div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-300 shrink-0 mt-0.5">
                      2
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                        Permitir orígenes desconocidos <Settings size={12} className="text-slate-400" />
                      </div>
                      <div className="text-[11px] text-slate-400">Abre el archivo descargado. Si es tu primera vez instalando un APK, el sistema te pedirá activar la opción de <strong>"Permitir desde esta fuente"</strong> o "Fuentes desconocidas" en la configuración.</div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-paso-green/20 border border-paso-green/30 flex items-center justify-center text-xs font-bold text-paso-green shrink-0 mt-0.5">
                      <CheckCircle2 size={14} />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-paso-green">Instala y Disfruta</div>
                      <div className="text-[11px] text-slate-400">Presiona <strong>"Instalar"</strong>, espera unos segundos a que finalice y abre PasoFit. ¡Tu salud y tus recompensas te esperan!</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-paso-green to-paso-blue"></div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default DownloadModal;
