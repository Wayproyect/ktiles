/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, PlayCircle, BookOpen, Star, Info, Download } from "lucide-react";
import { ScalePractice } from "./components/ScalePractice";
import { LetterMatchGame } from "./components/LetterMatchGame";
import { PianoKeyboard } from "./components/PianoKeyboard";

type View = "explore" | "scales" | "game" | "about";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("explore");
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstallable(false);
    }
    setDeferredPrompt(null);
  };

  const NavButton = ({ view, icon: Icon, label, color }: { view: View; icon: any; label: string; color: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`
        flex flex-col items-center justify-center p-2 md:p-4 rounded-2xl transition-all
        ${currentView === view ? `${color} text-white scale-105 md:scale-110 shadow-lg` : "bg-white text-gray-500 hover:bg-gray-50"}
      `}
    >
      <Icon size={24} className="md:size-8 mb-1" />
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">{label}</span>
      {currentView === view && (
        <motion.div layoutId="nav-underline" className="h-1 w-6 md:w-8 bg-white/50 rounded-full mt-1 md:mt-2" />
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-art-cream font-sans selection:bg-art-yellow selection:text-art-dark p-2 md:p-8 flex flex-col items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-[30px] md:rounded-[40px] border-4 md:border-8 border-art-red shadow-2xl overflow-hidden flex flex-col max-h-[100vh] md:max-h-none">
        {/* Header */}
        <header className="flex flex-row items-center justify-between px-4 py-3 md:px-8 md:py-6 bg-white border-b-4 border-art-yellow">
          <div className="flex items-center space-x-2 md:space-x-4">
            <div className="w-10 h-10 md:w-16 md:h-16 bg-art-red rounded-full flex items-center justify-center shadow-lg border-2 md:border-4 border-white text-xl md:text-3xl">
              🎹
            </div>
            <div className="hidden sm:block">
              <h1 id="app-title" className="text-xl md:text-4xl font-black text-art-red tracking-tight leading-none uppercase">
                Escalas <span className="text-art-teal">Mágicas</span>
              </h1>
              <p className="text-art-teal font-bold text-[10px] md:text-sm">
                ¡Sube y Baja!
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <nav className="flex space-x-1 md:space-x-2 bg-art-cream/30 p-1 md:p-2 rounded-3xl border-2 border-art-cream shadow-inner">
              <NavButton view="explore" icon={PlayCircle} label="Tocar" color="bg-art-red" />
              <NavButton view="scales" icon={BookOpen} label="Escalas" color="bg-art-teal" />
              <NavButton view="game" icon={Star} label="Jugar" color="bg-art-yellow" />
              <NavButton view="about" icon={Info} label="Info" color="bg-art-dark" />
            </nav>
            
            {isInstallable && (
              <button 
                onClick={handleInstall}
                className="bg-art-red text-white p-2 md:px-4 md:py-2 rounded-full font-black text-xs shadow-md hover:bg-art-red/90 transition-colors flex items-center gap-2"
              >
                <Download size={16} />
                <span className="hidden md:inline">INSTALAR</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="relative flex-1 overflow-y-auto p-4 md:p-8 min-h-0">
          <AnimatePresence mode="wait">
            {currentView === "explore" && (
              <motion.div
                key="explore"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center space-y-4 md:space-y-8"
              >
                <div className="text-center bg-white p-6 md:p-12 rounded-[40px] md:rounded-[60px] shadow-2xl border-4 md:border-8 border-art-teal relative overflow-hidden w-full">
                  <div className="absolute -top-4 -left-4 md:-top-6 md:-left-6 w-16 h-16 md:w-24 md:h-24 bg-art-yellow rounded-full border-4 border-white shadow-lg flex items-center justify-center text-2xl md:text-4xl transform -rotate-12 translate-x-4 translate-y-4">
                    ✨
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black text-art-teal mb-2 md:mb-4 uppercase tracking-tighter">Modo Explorador</h2>
                  <p className="text-art-dark/60 font-bold text-sm md:text-lg mb-4 md:mb-10">
                    Toca las teclas libremente.
                  </p>
                  <PianoKeyboard />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 w-full">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-art-yellow/10 p-4 md:p-8 rounded-[30px] md:rounded-[40px] border-4 border-art-yellow flex items-center space-x-4 md:space-x-6 shadow-xl transform -rotate-1 cursor-pointer"
                    onClick={() => setCurrentView('scales')}
                  >
                    <div className="bg-art-yellow text-white p-3 md:p-5 rounded-2xl shadow-lg border-2 md:border-4 border-white text-xl md:text-2xl">
                      🚀
                    </div>
                    <div>
                      <h4 className="font-black text-art-dark uppercase text-sm md:text-xl">Aprender Escalas</h4>
                      <p className="font-bold text-art-dark/40 uppercase text-[8px] md:text-xs tracking-widest">Sube a la cima</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-art-teal/10 p-4 md:p-8 rounded-[30px] md:rounded-[40px] border-4 border-art-teal flex items-center space-x-4 md:space-x-6 shadow-xl transform rotate-1 cursor-pointer"
                    onClick={() => setCurrentView('game')}
                  >
                    <div className="bg-art-teal text-white p-3 md:p-5 rounded-2xl shadow-lg border-2 md:border-4 border-white text-xl md:text-2xl">
                      🧩
                    </div>
                    <div>
                      <h4 className="font-black text-art-dark uppercase text-sm md:text-xl">Reto de Letras</h4>
                      <p className="font-bold text-art-dark/40 uppercase text-[8px] md:text-xs tracking-widest">Descifra el código</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {currentView === "scales" && (
              <motion.div
                key="scales"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <ScalePractice />
              </motion.div>
            )}

            {currentView === "game" && (
              <motion.div
                key="game"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <LetterMatchGame />
              </motion.div>
            )}

            {currentView === "about" && (
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white p-6 md:p-12 rounded-[40px] md:rounded-[60px] shadow-2xl border-4 md:border-8 border-art-yellow space-y-4 md:space-y-8"
              >
                <div className="transform -rotate-1">
                  <h2 className="text-2xl md:text-4xl font-black text-art-red uppercase tracking-tight">Sobre Escalas Mágicas</h2>
                  <div className="h-1 md:h-2 w-20 md:w-32 bg-art-teal rounded-full mt-2" />
                </div>
                
                <p className="text-art-dark/80 leading-relaxed text-sm md:text-xl font-bold">
                  Esta aventura musical fue diseñada para que pequeños grandes artistas den sus primeros pasos pianísticos con alegría.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 pt-2 md:pt-6">
                  <div className="bg-art-cream p-4 md:p-6 rounded-[20px] md:rounded-[30px] border-2 md:border-4 border-art-teal/20 space-y-2 md:space-y-3 transform rotate-1">
                    <h4 className="font-black text-art-teal uppercase text-[10px] md:text-sm tracking-widest">Escalas Reales</h4>
                    <p className="text-xs md:text-base text-art-dark/60 font-bold">Domina el Do-Re-Mi en todas las direcciones.</p>
                  </div>
                  <div className="bg-art-cream p-4 md:p-6 rounded-[20px] md:rounded-[30px] border-2 md:border-4 border-art-red/20 space-y-2 md:space-y-3 transform -rotate-1">
                    <h4 className="font-black text-art-red uppercase text-[10px] md:text-sm tracking-widest">Código Secreto</h4>
                    <p className="text-xs md:text-base text-art-dark/60 font-bold">Descubre por qué las notas tienen nombres de letras.</p>
                  </div>
                </div>
                
                <div className="pt-4 md:pt-10 border-t-2 md:border-t-4 border-dashed border-art-cream flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
                  <span className="text-[10px] md:text-lg font-black text-art-teal/40 uppercase tracking-tighter">Hecho con 🎹 para mini músicos</span>
                  <button 
                    onClick={() => setCurrentView('explore')}
                    className="bg-art-red text-white px-6 py-2 md:px-10 md:py-4 rounded-full font-black text-sm md:text-xl shadow-[0_4px_0_#D64545] md:shadow-[0_8px_0_#D64545] hover:transform hover:translate-y-1 active:shadow-none transition-all"
                  >
                    ¡A TOCAR!
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="py-2 md:py-8 text-center text-art-dark/20 font-black text-[8px] md:text-sm uppercase tracking-[0.6em]">
          Escalas Mágicas &copy; 2026
        </footer>
      </div>
    </div>
  );
}
