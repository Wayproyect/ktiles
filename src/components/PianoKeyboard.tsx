/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useAudio } from "@/src/hooks/useAudio";

interface PianoKey {
  note: string;
  label: string;
  letter: string;
}

const KEYS: PianoKey[] = [
  { note: "C", label: "Do", letter: "C" },
  { note: "D", label: "Re", letter: "D" },
  { note: "E", label: "Mi", letter: "E" },
  { note: "F", label: "Fa", letter: "F" },
  { note: "G", label: "Sol", letter: "G" },
  { note: "A", label: "La", letter: "A" },
  { note: "B", label: "Si", letter: "B" },
  { note: "C2", label: "Do", letter: "C" },
];

interface PianoKeyboardProps {
  activeNote?: string;
  onKeyPress?: (note: string) => void;
  highlightedKeys?: string[];
  showLabelsOnly?: boolean;
}

export function PianoKeyboard({ activeNote, onKeyPress, highlightedKeys = [], showLabelsOnly = false }: PianoKeyboardProps) {
  const { playNote } = useAudio();

  const handlePress = (note: string) => {
    playNote(note);
    onKeyPress?.(note);
  };

  return (
    <div className="flex justify-center items-stretch h-32 sm:h-40 md:h-64 w-full max-w-2xl mx-auto bg-art-dark p-2 md:p-4 rounded-t-[30px] md:rounded-t-[40px] shadow-2xl overflow-hidden gap-1 hover:perspective-1000">
      {KEYS.map((key) => {
        const isHighlighted = highlightedKeys.includes(key.note) || activeNote === key.note;
        return (
          <motion.button
            key={`${key.note}-${key.label}`}
            id={`key-${key.note}`}
            whileTap={{ scaleY: 0.95, translateY: 4 }}
            onClick={() => handlePress(key.note)}
            className={`
              flex flex-col items-center justify-end pb-4
              flex-1 rounded-b-xl border-b-8 border-gray-300
              shadow-lg h-full transition-all cursor-pointer
              ${isHighlighted 
                ? "bg-white ring-4 ring-inset ring-art-red border-art-red/50 text-art-red" 
                : "bg-white text-art-dark hover:bg-gray-50"}
            `}
          >
            {!showLabelsOnly && <div className="text-xl font-black mb-1">{key.letter}</div>}
            <div className={`
              font-black uppercase tracking-widest
              ${showLabelsOnly ? "text-xl opacity-100" : "text-[10px] opacity-50"}
            `}>
              {key.label}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
