import { useEffect, useState } from 'react';
import { useGameStore, inputState, type MapType } from '@/store/gameStore';

const GameUI = () => {
  const gameState = useGameStore((s) => s.gameState);
  const score = useGameStore((s) => s.score);
  const highScores = useGameStore((s) => s.highScores);
  const currentMap = useGameStore((s) => s.currentMap);
  const streak = useGameStore((s) => s.streak);
  const memeToast = useGameStore((s) => s.memeToast);
  const isNewHighScore = useGameStore((s) => s.isNewHighScore);
  const startGame = useGameStore((s) => s.startGame);
  const goToMenu = useGameStore((s) => s.goToMenu);
  const goToMapSelect = useGameStore((s) => s.goToMapSelect);
  const setMap = useGameStore((s) => s.setMap);
  const getGameOverMessage = useGameStore((s) => s.getGameOverMessage);

  const [gameOverMsg, setGameOverMsg] = useState('');

  useEffect(() => {
    if (gameState === 'gameover') {
      setGameOverMsg(getGameOverMessage());
    }
  }, [gameState, getGameOverMessage]);

  // ===================== MAIN MENU =====================
  if (gameState === 'menu') {
    return (
      <div className="fixed inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
        <div className="pointer-events-auto flex flex-col items-center gap-6">
          <div className="text-center animate-float">
            <h1 className="text-6xl md:text-8xl font-display font-bold text-primary neon-text">
              SPACE CAT
            </h1>
            <p className="text-xl md:text-2xl text-secondary font-display mt-2">
              🐱 Meow to the Stars! 🌟
            </p>
          </div>

          <button
            className="game-button-primary text-2xl md:text-3xl mt-8 animate-pulse-glow"
            onClick={startGame}
          >
            🚀 PLAY
          </button>

          <button
            className="game-button-secondary text-lg"
            onClick={goToMapSelect}
          >
            🗺️ Maps
          </button>

          <p className="text-muted-foreground text-sm mt-4 font-body">
            Use WASD or Arrow Keys to fly!
          </p>
        </div>
      </div>
    );
  }

  // =================== MAP SELECT ===================
  if (gameState === 'mapselect') {
    const maps: { id: MapType; name: string; icon: string; available: boolean; desc: string }[] = [
      { id: 'space', name: 'Neon Galaxy', icon: '🌌', available: true, desc: 'Dodge goofy asteroids in space!' },
      { id: 'desert', name: 'Sand Oasis', icon: '🏜️', available: true, desc: 'Fly through cacti & pyramids!' },
      { id: 'ocean', name: 'Bubble Reef', icon: '🐠', available: true, desc: 'Swim past corals & jellyfish!' },
    ];

    return (
      <div className="fixed inset-0 z-10 flex flex-col items-center justify-center pointer-events-none">
        <div className="pointer-events-auto flex flex-col items-center gap-4 max-w-md w-full px-4">
          <h2 className="text-4xl font-display font-bold text-foreground mb-2">Choose Your Map</h2>

          {maps.map((m) => (
            <button
              key={m.id}
              className={`game-card w-full flex items-center gap-4 text-left transition-all duration-200 ${
                m.available ? 'cursor-pointer hover:scale-105' : 'opacity-50 cursor-not-allowed'
              } ${currentMap === m.id ? 'ring-2 ring-primary' : ''}`}
              onClick={() => m.available && setMap(m.id)}
              disabled={!m.available}
            >
              <span className="text-4xl">{m.icon}</span>
              <div>
                <h3 className="text-xl font-display font-bold text-foreground">{m.name}</h3>
                <p className="text-muted-foreground text-sm font-body">{m.desc}</p>
                {m.available && (highScores[m.id] || 0) > 0 && (
                  <p className="text-star-gold text-xs font-body">👑 Best: {highScores[m.id]}</p>
                )}
              </div>
            </button>
          ))}

          <div className="flex gap-4 mt-4">
            <button className="game-button-primary" onClick={startGame}>
              🚀 Play
            </button>
            <button className="game-button-secondary" onClick={goToMenu}>
              ← Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =================== PLAYING HUD ===================
  if (gameState === 'playing') {
    return (
      <>
        {/* Score HUD */}
        <div className="fixed top-4 left-0 right-0 z-10 flex justify-between items-start px-4 md:px-6 pointer-events-none">
          <div className="game-card py-3 px-5">
            <p className="text-xs text-muted-foreground font-body">SCORE</p>
            <p className="text-3xl font-display font-bold text-foreground">{score}</p>
          </div>
          <div className="game-card py-3 px-5 text-right">
            <p className="text-xs text-muted-foreground font-body">👑 BEST</p>
            <p className="text-xl font-display font-bold text-star-gold">
              {highScores[currentMap] || 0}
            </p>
          </div>
        </div>

        {/* Streak */}
        {streak >= 3 && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <div className="game-card py-1 px-4">
              <p className="text-accent font-display font-bold text-sm">
                🔥 Streak x{streak}
              </p>
            </div>
          </div>
        )}

        {/* Meme toast */}
        {memeToast && (
          <div className="fixed top-1/3 left-1/2 -translate-x-1/2 z-20 pointer-events-none animate-fade-in">
            <div className="game-card border-primary py-3 px-6">
              <p className="text-primary font-display font-bold text-lg text-center">
                {memeToast}
              </p>
            </div>
          </div>
        )}

        {/* Mobile controls */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-10 md:hidden pointer-events-auto">
          <div className="grid grid-cols-3 gap-2 w-48">
            <div />
            <button
              className="game-touch-btn"
              onPointerDown={() => { inputState.up = true; }}
              onPointerUp={() => { inputState.up = false; }}
              onPointerLeave={() => { inputState.up = false; }}
            >
              ▲
            </button>
            <div />
            <button
              className="game-touch-btn"
              onPointerDown={() => { inputState.left = true; }}
              onPointerUp={() => { inputState.left = false; }}
              onPointerLeave={() => { inputState.left = false; }}
            >
              ◀
            </button>
            <button
              className="game-touch-btn"
              onPointerDown={() => { inputState.down = true; }}
              onPointerUp={() => { inputState.down = false; }}
              onPointerLeave={() => { inputState.down = false; }}
            >
              ▼
            </button>
            <button
              className="game-touch-btn"
              onPointerDown={() => { inputState.right = true; }}
              onPointerUp={() => { inputState.right = false; }}
              onPointerLeave={() => { inputState.right = false; }}
            >
              ▶
            </button>
          </div>
        </div>
      </>
    );
  }

  // =================== GAME OVER ===================
  if (gameState === 'gameover') {
    return (
      <div className="fixed inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"
        style={{ background: 'hsl(250 30% 5% / 0.6)', backdropFilter: 'blur(8px)' }}
      >
        <div className="pointer-events-auto flex flex-col items-center gap-5 game-card max-w-sm w-full mx-4">
          {isNewHighScore && (
            <div className="rounded-2xl px-6 py-2 border border-star-gold animate-pulse-glow"
              style={{ background: 'hsl(45 100% 60% / 0.15)' }}
            >
              <p className="text-star-gold font-display font-bold text-xl">
                🏆 NEW HIGH SCORE! 🏆
              </p>
            </div>
          )}

          <div className="text-center">
            <p className="text-muted-foreground font-body text-sm">YOUR SCORE</p>
            <p className="text-5xl font-display font-bold text-foreground">{score}</p>
            <p className="text-star-gold font-body text-sm mt-1">
              👑 Best: {highScores[currentMap] || 0}
            </p>
          </div>

          <p className="text-muted-foreground font-body text-center italic text-sm">
            "{gameOverMsg}"
          </p>

          <div className="flex flex-col gap-3 w-full">
            <button className="game-button-primary w-full" onClick={startGame}>
              🔄 Try Again
            </button>
            <button className="game-button-secondary w-full" onClick={goToMapSelect}>
              🗺️ Change Map
            </button>
            <button className="game-button-secondary w-full" onClick={goToMenu}>
              🏠 Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default GameUI;
