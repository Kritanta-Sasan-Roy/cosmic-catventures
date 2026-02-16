import { create } from 'zustand';

export type MapType = 'space' | 'desert' | 'ocean';
export type GameStateType = 'menu' | 'playing' | 'gameover' | 'mapselect';

const MEME_COLLECT_MESSAGES = [
  "That dodge was clean, no crumbs. 🐱",
  "You're low-key cracked at this.",
  "Zero mistakes spotted. Certified W.",
  "I believe in your speedrun arc.",
  "No bonk streak activated! 🔥",
  "Peak cat performance detected.",
  "Flawless flight mode engaged.",
  "You're built different. 🐱",
];

const MEME_GAMEOVER_MESSAGES = [
  "That run was mid… try again?",
  "Skill issue? Nah, just bad luck. 🐱",
  "The asteroids were kinda sus, not gonna lie.",
  "Respawning in 3… 2… 1…",
  "Even legends take Ls sometimes.",
  "Peak performance requires peak practice.",
];

interface GameStore {
  gameState: GameStateType;
  score: number;
  highScores: Record<string, number>;
  currentMap: MapType;
  streak: number;
  memeToast: string | null;
  isNewHighScore: boolean;
  startGame: () => void;
  endGame: () => void;
  goToMenu: () => void;
  goToMapSelect: () => void;
  addScore: (points: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  setMap: (map: MapType) => void;
  triggerMemeToast: () => void;
  clearMemeToast: () => void;
  getGameOverMessage: () => string;
}

function loadHighScores(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem('spaceCatHighScores') || '{}');
  } catch {
    return {};
  }
}

export const useGameStore = create<GameStore>((set, get) => ({
  gameState: 'menu',
  score: 0,
  highScores: loadHighScores(),
  currentMap: 'space',
  streak: 0,
  memeToast: null,
  isNewHighScore: false,

  startGame: () => set({ gameState: 'playing', score: 0, streak: 0, isNewHighScore: false }),

  endGame: () => {
    const { score, currentMap, highScores } = get();
    const isNew = score > (highScores[currentMap] || 0);
    const newHighScores = isNew ? { ...highScores, [currentMap]: score } : highScores;
    if (isNew) {
      try { localStorage.setItem('spaceCatHighScores', JSON.stringify(newHighScores)); } catch { /* noop */ }
    }
    set({ gameState: 'gameover', highScores: newHighScores, isNewHighScore: isNew });
  },

  goToMenu: () => set({ gameState: 'menu' }),
  goToMapSelect: () => set({ gameState: 'mapselect' }),
  addScore: (points) => set((s) => ({ score: s.score + points })),

  incrementStreak: () => {
    const newStreak = get().streak + 1;
    set({ streak: newStreak });
    if (newStreak > 0 && newStreak % 5 === 0) get().triggerMemeToast();
  },

  resetStreak: () => set({ streak: 0 }),
  setMap: (currentMap) => set({ currentMap }),

  triggerMemeToast: () => {
    const msg = MEME_COLLECT_MESSAGES[Math.floor(Math.random() * MEME_COLLECT_MESSAGES.length)];
    set({ memeToast: msg });
    setTimeout(() => get().clearMemeToast(), 2500);
  },

  clearMemeToast: () => set({ memeToast: null }),
  getGameOverMessage: () => MEME_GAMEOVER_MESSAGES[Math.floor(Math.random() * MEME_GAMEOVER_MESSAGES.length)],
}));

// Shared input state for keyboard + touch controls
export const inputState = { left: false, right: false, up: false, down: false };
