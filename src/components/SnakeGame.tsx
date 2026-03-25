import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) break;
    }
    setFood(newFood);
  }, [snake]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + direction.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + direction.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check if ate food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        generateFood();
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!isPaused && !isGameOver) {
      gameLoopRef.current = setInterval(moveSnake, 150);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, isPaused, isGameOver]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
    generateFood();
  };

  return (
    <div className="flex flex-col items-center gap-4 p-4 neon-border bg-black/80 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      
      <div className="flex justify-between w-full font-pixel text-2xl text-[var(--neon-cyan)]">
        <span className="glitch-text">SCORE: {score.toString().padStart(5, '0')}</span>
        <span className={isPaused ? 'animate-pulse' : ''}>{isPaused ? 'PAUSED' : 'ACTIVE'}</span>
      </div>

      <div 
        className="grid bg-gray-900/50 border border-[var(--neon-cyan)]/30"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '300px',
          height: '300px'
        }}
      >
        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isHead = snake[0].x === x && snake[0].y === y;
          const isFood = food.x === x && food.y === y;

          return (
            <div 
              key={i}
              className={`w-full h-full border-[0.5px] border-white/5 ${
                isHead ? 'bg-[var(--neon-cyan)] shadow-[0_0_10px_var(--neon-cyan)]' : 
                isSnake ? 'bg-[var(--neon-cyan)]/60' : 
                isFood ? 'bg-[var(--neon-magenta)] shadow-[0_0_15px_var(--neon-magenta)] animate-pulse' : ''
              }`}
            />
          );
        })}
      </div>

      {isGameOver && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-10"
        >
          <h2 className="text-4xl font-pixel text-[var(--neon-magenta)] glitch-text mb-4">SYSTEM_FAILURE</h2>
          <button 
            onClick={resetGame}
            className="px-6 py-2 neon-border-magenta text-[var(--neon-magenta)] font-pixel text-xl hover:bg-[var(--neon-magenta)] hover:text-black transition-colors"
          >
            REBOOT_GAME
          </button>
        </motion.div>
      )}

      {!isGameOver && isPaused && (
        <button 
          onClick={() => setIsPaused(false)}
          className="mt-2 px-6 py-2 neon-border text-[var(--neon-cyan)] font-pixel text-xl hover:bg-[var(--neon-cyan)] hover:text-black transition-colors"
        >
          START_CORE
        </button>
      )}

      <div className="text-[10px] text-white/40 font-mono uppercase tracking-widest mt-2">
        Use Arrows to Navigate // Space to Pause
      </div>
    </div>
  );
}
