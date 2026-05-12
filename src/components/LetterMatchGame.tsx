import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PianoKeyboard } from './PianoKeyboard';
import { Star, CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const NOTE_PAIRS = [
  { note: "C", label: "Do", letter: "C" },
  { note: "D", label: "Re", letter: "D" },
  { note: "E", label: "Mi", letter: "E" },
  { note: "F", label: "Fa", letter: "F" },
  { note: "G", label: "Sol", letter: "G" },
  { note: "A", label: "La", letter: "A" },
  { note: "B", label: "Si", letter: "B" },
];

export function LetterMatchGame() {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const [hadMistake, setHadMistake] = useState(false);
  const [reinforcementCount, setReinforcementCount] = useState(0);

  // Shuffle notes for the game
  const gameNotes = useMemo(() => {
    return [...NOTE_PAIRS].sort(() => Math.random() - 0.5);
  }, [completed]);

  // Reset reinforcement state when challenge changes
  useEffect(() => {
    setHadMistake(false);
    setReinforcementCount(0);
  }, [currentChallenge]);

  const current = gameNotes[currentChallenge];

  const handleKeyPress = (note: string) => {
    if (showFeedback || completed) return;

    // Check if the pressed note's basic note name matches the target (ignoring octaves for simplicity in this game)
    const pressedBaseNote = note.replace(/\d/, '');
    const correctBaseNote = current.note.replace(/\d/, '');

    if (pressedBaseNote === correctBaseNote) {
      setShowFeedback('correct');
      
      // Reinforcement logic: if they made a mistake, they must repeat it 3 times
      if (hadMistake && reinforcementCount < 2) {
        setReinforcementCount(prev => prev + 1);
        setTimeout(() => setShowFeedback(null), 800);
        return;
      }

      setScore(score + 1);
      setTimeout(() => {
        if (currentChallenge === gameNotes.length - 1) {
          setCompleted(true);
          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 }
          });
        } else {
          setCurrentChallenge(currentChallenge + 1);
          setShowFeedback(null);
        }
      }, 1000);
    } else {
      setHadMistake(true);
      setShowFeedback('wrong');
      setTimeout(() => setShowFeedback(null), 1000);
    }
  };

  const reset = () => {
    setCurrentChallenge(0);
    setScore(0);
    setCompleted(false);
    setShowFeedback(null);
  };

  return (
    <div className="flex flex-col items-center space-y-4 md:space-y-8 p-4 md:p-12 bg-white rounded-[40px] md:rounded-[60px] border-4 md:border-8 border-art-teal shadow-2xl">
      <div className="text-center">
        <h2 className="text-xl md:text-4xl font-black text-art-teal mb-1 md:mb-2 uppercase tracking-tight">Desafío de Letras</h2>
        <div className="flex justify-center items-center space-x-2 text-art-yellow font-black">
          <Star fill="currentColor" size={20} className="md:size-8" />
          <span className="text-xl md:text-3xl tracking-tighter">{score} / {gameNotes.length}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!completed ? (
          <motion.div 
            key={currentChallenge}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="flex flex-col items-center w-full"
          >
            <div className="text-5xl md:text-8xl font-black text-art-dark bg-art-cream px-8 py-4 md:px-16 md:py-10 rounded-[30px] md:rounded-[40px] border-b-4 md:border-b-8 border-art-yellow mb-4 md:mb-8 shadow-inner">
              {current.letter}
            </div>
            <p className="text-sm md:text-2xl font-black text-art-teal uppercase mb-4 md:mb-8">
              {hadMistake ? `¡Reforcemos! (${reinforcementCount + 1}/3)` : `¿Qué nota es la letra ${current.letter}?`}
            </p>
            
            <div className="relative w-full">
              <PianoKeyboard 
                onKeyPress={handleKeyPress} 
                highlightedKeys={showFeedback === 'correct' ? [current.note] : []} 
                showLabelsOnly={true}
              />
              
              <AnimatePresence>
                {showFeedback && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1.2 }}
                    exit={{ scale: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                  >
                    {showFeedback === 'correct' ? (
                      <CheckCircle2 size={60} className="md:size-[120px] text-art-teal" strokeWidth={3} />
                    ) : (
                      <XCircle size={60} className="md:size-[120px] text-art-red" strokeWidth={3} />
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center space-y-4 md:space-y-8 py-6 md:py-12"
          >
            <div className="text-6xl md:text-9xl animate-bounce">🏆</div>
            <h3 className="text-2xl md:text-5xl font-black text-art-teal uppercase tracking-tighter text-center">¡Maestro del Piano!</h3>
            <p className="text-sm md:text-2xl text-art-dark/60 font-bold">Eres un genio musical.</p>
            <button 
              onClick={reset}
              className="bg-art-red text-white px-8 py-3 md:px-12 md:py-5 rounded-full font-black text-lg md:text-2xl shadow-[0_4px_0_#D64545] md:shadow-[0_8px_0_#D64545] hover:transform hover:translate-y-1 active:shadow-none transition-all"
            >
              OTRA VEZ
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
