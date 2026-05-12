import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PianoKeyboard } from './PianoKeyboard';
import { Trophy, ArrowUp, ArrowDown } from 'lucide-react';
import confetti from 'canvas-confetti';

const SCALE_ASCENDING = ["C", "D", "E", "F", "G", "A", "B", "C2"];
const SCALE_DESCENDING = ["C2", "B", "A", "G", "F", "E", "D", "C"];

export function ScalePractice() {
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  const currentScale = direction === 'asc' ? SCALE_ASCENDING : SCALE_DESCENDING;

  const handleKeyPress = (note: string) => {
    if (completed) return;

    if (note === currentScale[step]) {
      if (step === currentScale.length - 1) {
        setCompleted(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FFD700', '#FF6347', '#40E0D0']
        });
      } else {
        setStep(step + 1);
      }
    } else {
      // Wrong note, visual feedback could be added here
    }
  };

  const reset = (newDir?: 'asc' | 'desc') => {
    if (newDir) setDirection(newDir);
    setStep(0);
    setCompleted(false);
  };

  return (
    <div className="flex flex-col items-center space-y-4 md:space-y-8 p-4 md:p-12 bg-white rounded-[40px] md:rounded-[60px] border-4 md:border-8 border-art-yellow shadow-2xl relative overflow-hidden">
      <div className="text-center">
        <h2 className="text-xl md:text-4xl font-black text-art-red mb-1 md:mb-2 uppercase tracking-tight">
          {direction === 'asc' ? 'Escala Ascendente' : 'Escala Descendente'}
        </h2>
        <p className="text-art-teal font-bold text-sm md:text-lg">Toca las notas en orden:</p>
      </div>

      <div className="flex space-x-2 md:space-x-6">
        <button
          onClick={() => reset('asc')}
          className={`flex items-center space-x-2 px-4 py-2 md:px-8 md:py-4 rounded-full font-black text-sm md:text-xl transition-all ${
            direction === 'asc' 
              ? 'bg-art-red text-white shadow-[0_4px_0_#D64545] md:shadow-[0_8px_0_#D64545] translate-y-[-2px] md:translate-y-[-4px]' 
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          <ArrowUp size={16} className="md:size-6" />
          <span>ASCENDENTE</span>
        </button>
        <button
          onClick={() => reset('desc')}
          className={`flex items-center space-x-2 px-4 py-2 md:px-8 md:py-4 rounded-full font-black text-sm md:text-xl transition-all ${
            direction === 'desc' 
              ? 'bg-art-red text-white shadow-[0_4px_0_#D64545] md:shadow-[0_8px_0_#D64545] translate-y-[-2px] md:translate-y-[-4px]' 
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          <ArrowDown size={16} className="md:size-6" />
          <span>DESCENDENTE</span>
        </button>
      </div>

      <div className="relative w-full">
        <PianoKeyboard 
          activeNote={currentScale[step]} 
          onKeyPress={handleKeyPress}
          highlightedKeys={completed ? currentScale : [currentScale[step]]}
        />
        
        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-white/20 backdrop-blur-md rounded-[40px] md:rounded-[60px]"
            >
              <div className="bg-white p-6 md:p-12 rounded-full shadow-2xl border-4 md:border-8 border-art-yellow flex flex-col items-center transform scale-100 md:scale-125">
                <Trophy size={40} className="md:size-20 text-art-yellow mb-2 md:mb-4" />
                <h3 className="text-xl md:text-3xl font-black text-art-red uppercase">¡Increíble!</h3>
                <button 
                  onClick={() => reset()}
                  className="mt-4 md:mt-6 bg-art-teal text-white px-6 py-2 md:px-8 md:py-3 rounded-full font-black text-sm md:text-base hover:bg-teal-600 transition-all shadow-lg active:scale-95"
                >
                  OTRA VEZ
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex justify-center space-x-2 md:space-x-3">
        {currentScale.map((_, i) => (
          <div
            key={i}
            className={`w-3 h-3 md:w-6 md:h-6 rounded-lg border-2 md:border-4 transition-all transform ${
              i < step ? 'bg-art-teal border-teal-600 rotate-12 scale-110' : 
              i === step && !completed ? 'bg-art-yellow border-yellow-500 animate-bounce' : 
              completed ? 'bg-art-teal border-teal-600' : 'bg-gray-100 border-gray-200 opacity-30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
