# 🤖 Agents Context (agents.md)

This document provides technical context and architectural guidelines for AI agents working on the **Magic Scales (Ktiles)** project.

## 🏗️ Architecture Overview

Magic Scales is a lightweight, high-performance Single Page Application (SPA) built with modern web technologies focused on accessibility and interactive learning.

- **Framework:** React 19 (using the latest stable features).
- **Build Tool:** Vite 6.
- **Language:** TypeScript (strict mode).
- **Styling:** Tailwind CSS 4 (using the new `@tailwindcss/vite` plugin).
- **Animations:** Framer Motion (`motion/react`).
- **Icons:** Lucide React.

## 🔊 Audio Engine

The application uses a custom-built audio engine to avoid heavy dependencies and ensure low latency.

- **Hook:** `src/hooks/useAudio.ts`
- **Implementation:** Web Audio API (`AudioContext`).
- **Synthesis:** Real-time oscillators (Sine waves) with exponential gain ramping to prevent "clicking" and provide a natural decay.
- **Frequencies:** Standard A440 tuning for the C Major scale (C4 to C5).

## 🎨 Design System & UI

The UI follows a "Premium Playful" aesthetic, specifically designed for children but with a high-end feel.

- **Font:** Inter (900 weight for headers).
- **Design Tokens (Tailwind):**
  - `art-cream`: `#FFF9E6` (Warm background)
  - `art-red`: `#FF6B6B` (Energy/Action)
  - `art-teal`: `#4ECDC4` (Growth/Learning)
  - `art-yellow`: `#FFE66D` (Highlight/Reward)
  - `art-dark`: `#2D3436` (Typography)
- **Key UI Patterns:**
  - Heavy borders (8px) for a "tactile" feel.
  - Large border-radius (40px-60px).
  - Skewed/Rotated elements (1-2 degrees) for organic layout.
  - Interactive "bounce" and "squish" animations via Framer Motion.

## 🧠 AI Integration (Planned/Partial)

The project includes `@google/genai` and a `GEMINI_API_KEY` configuration.
- **Current State:** The API is initialized in `vite.config.ts` but the primary game logic is currently deterministic.
- **Vision:** Potential for AI-generated melodies, adaptive difficulty, or voice-based feedback.

## 📂 Project Structure

- `src/App.tsx`: Central hub. Handles view switching and main layout.
- `src/components/`:
  - `PianoKeyboard.tsx`: The core reusable UI for musical input.
  - `ScalePractice.tsx`: Logic for sequential note validation.
  - `LetterMatchGame.tsx`: Logic for note-to-letter association.
- `src/hooks/useAudio.ts`: Singleton-like audio controller.

## 🛠️ Development Guidelines

1. **Keep it Visual:** Every interaction must have a visual response (scale, color change, or movement).
2. **Audio-Visual Sync:** Ensure `useAudio` triggers are closely tied to UI state changes.
3. **Accessibility:** Use high-contrast colors and large touch targets (ideal for tablets/mobile).
4. **Performance:** Avoid re-rendering the entire `PianoKeyboard` on every note; use optimized state updates.

## 🧠 Pedagogical Logic

- **Reinforcement Mode (LetterMatchGame):** If a user incorrectly identifies a note, the game enters a reinforcement state. The user must then hit the correct note 3 times to ensure mastery before moving to the next challenge. This is tracked via `hadMistake` and `reinforcementCount` states.

---
*Last Updated: 2026-05-12*
