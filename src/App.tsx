/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Music, PlayCircle, BookOpen, Star, Info } from "lucide-react";
import { ScalePractice } from "./components/ScalePractice";
import { LetterMatchGame } from "./components/LetterMatchGame";
import { PianoKeyboard } from "./components/PianoKeyboard";

type View = "explore" | "scales" | "game" | "about";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("explore");

  const NavButton = ({ view, icon: Icon, label, color }: { view: View; icon: any; label: string; color: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`
        flex flex-col items-center justify-center p-4 rounded-2xl transition-all
        ${currentView === view ? `${color} text-white scale-110 shadow-lg` : "bg-white text-gray-500 hover:bg-gray-50"}
      `}
    >
      <Icon size={32} className="mb-1" />
      <span className="text-xs font-bold uppercase tracking-wider">{label}</span>
      {currentView === view && (
        <motion.div layoutId="nav-underline" className="h-1 w-8 bg-white/50 rounded-full mt-2" />
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-art-cream font-sans selection:bg-art-yellow selection:text-art-dark p-4 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-[40px] border-8 border-art-red shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between px-8 py-6 bg-white border-b-4 border-art-yellow space-y-6 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-art-red rounded-full flex items-center justify-center shadow-lg border-4 border-white text-3xl">
              🎹
            </div>
            <div>
              <h1 id="app-title" className="text-4xl font-black text-art-red tracking-tight leading-none uppercase">
                Escalas <span className="text-art-teal">Mágicas</span>
              </h1>
              <p className="text-art-teal font-bold text-sm">
                Lección: ¡Sube y Baja!
              </p>
            </div>
          </div>

          <nav className="flex space-x-2 bg-art-cream/30 p-2 rounded-3xl border-2 border-art-cream shadow-inner">
            <NavButton view="explore" icon={PlayCircle} label="Tocar" color="bg-art-red" />
            <NavButton view="scales" icon={BookOpen} label="Escalas" color="bg-art-teal" />
            <NavButton view="game" icon={Star} label="Jugar" color="bg-art-yellow" />
            <NavButton view="about" icon={Info} label="Info" color="bg-art-dark" />
          </nav>
        </header>

        {/* Main Content Area */}
        <main className="relative min-h-[600px] p-8">
          <AnimatePresence mode="wait">
            {currentView === "explore" && (
              <motion.div
                key="explore"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col items-center space-y-8"
              >
                <div className="text-center bg-white p-12 rounded-[60px] shadow-2xl border-8 border-art-teal relative overflow-hidden w-full">
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-art-yellow rounded-full border-4 border-white shadow-lg flex items-center justify-center text-4xl transform -rotate-12 translate-x-4 translate-y-4">
                    ✨
                  </div>
                  <h2 className="text-4xl font-black text-art-teal mb-4 uppercase tracking-tighter">Modo Explorador</h2>
                  <p className="text-art-dark/60 font-bold text-lg mb-10">
                    Toca las teclas libremente para descubrir el mapa de los sonidos.
                  </p>
                  <PianoKeyboard />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-art-yellow/10 p-8 rounded-[40px] border-4 border-art-yellow flex items-center space-x-6 shadow-xl transform -rotate-1 cursor-pointer"
                    onClick={() => setCurrentView('scales')}
                  >
                    <div className="bg-art-yellow text-white p-5 rounded-2xl shadow-lg border-4 border-white text-2xl">
                      🚀
                    </div>
                    <div>
                      <h4 className="font-black text-art-dark uppercase text-xl">Aprender Escalas</h4>
                      <p className="font-bold text-art-dark/40 uppercase text-xs tracking-widest">Sube a la cima musical</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="bg-art-teal/10 p-8 rounded-[40px] border-4 border-art-teal flex items-center space-x-6 shadow-xl transform rotate-1 cursor-pointer"
                    onClick={() => setCurrentView('game')}
                  >
                    <div className="bg-art-teal text-white p-5 rounded-2xl shadow-lg border-4 border-white text-2xl">
                      🧩
                    </div>
                    <div>
                      <h4 className="font-black text-art-dark uppercase text-xl">Reto de Letras</h4>
                      <p className="font-bold text-art-dark/40 uppercase text-xs tracking-widest">Descifra el código</p>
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
                className="bg-white p-12 rounded-[60px] shadow-2xl border-8 border-art-yellow space-y-8"
              >
                <div className="transform -rotate-1">
                  <h2 className="text-4xl font-black text-art-red uppercase tracking-tight">Sobre Escalas Mágicas</h2>
                  <div className="h-2 w-32 bg-art-teal rounded-full mt-2" />
                </div>
                
                <p className="text-art-dark/80 leading-relaxed text-xl font-bold">
                  Esta aventura musical fue diseñada para que pequeños grandes artistas den sus primeros pasos pianísticos con alegría.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                  <div className="bg-art-cream p-6 rounded-[30px] border-4 border-art-teal/20 space-y-3 transform rotate-1">
                    <h4 className="font-black text-art-teal uppercase text-sm tracking-widest">Escalas Reales</h4>
                    <p className="text-base text-art-dark/60 font-bold">Domina el Do-Re-Mi en todas las direcciones del mapa musical.</p>
                  </div>
                  <div className="bg-art-cream p-6 rounded-[30px] border-4 border-art-red/20 space-y-3 transform -rotate-1">
                    <h4 className="font-black text-art-red uppercase text-sm tracking-widest">Código Secreto</h4>
                    <p className="text-base text-art-dark/60 font-bold">Descubre por qué las notas tienen nombres de letras (A, B, C...).</p>
                  </div>
                </div>
                
                <div className="pt-10 border-t-4 border-dashed border-art-cream flex flex-col md:flex-row items-center justify-between gap-6">
                  <span className="text-lg font-black text-art-teal/40 uppercase tracking-tighter">Hecho con 🎹 para mini músicos</span>
                  <button 
                    onClick={() => setCurrentView('explore')}
                    className="bg-art-red text-white px-10 py-4 rounded-full font-black text-xl shadow-[0_8px_0_#D64545] hover:transform hover:translate-y-1 active:shadow-none transition-all"
                  >
                    ¡A TOCAR!
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="py-8 text-center text-art-dark/20 font-black text-sm uppercase tracking-[0.6em]">
          Escalas Mágicas &copy; 2026
        </footer>
      </div>
    </div>
  );
}
