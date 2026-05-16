import { useCallback, useEffect, useRef, useState } from 'react';
import { PERFECT_BANK, ALL_CHARS, GRID_SIZE, QUESTIONS_PER_GAME, TIME_LIMIT } from './data/questionBank';
import { audio } from './logic/audio/audioEngine';
import {
  buildCharGrid,
  buildEmptySlots,
  findHintPlacement,
  resolveCurrentWord,
  selectQuestions,
} from './logic/engine/gameEngine';
import { useGameTimer } from './logic/hooks/useGameTimer';
import { Particles } from './view/components/Particles';
import { EndScreen } from './view/screens/EndScreen';
import { PlayingScreen } from './view/screens/PlayingScreen';
import { StartScreen } from './view/screens/StartScreen';

function buildParticles(x, y, count, type = 'burst') {
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.5;
    const velocity = type === 'burst' ? 50 + Math.random() * 150 : 20 + Math.random() * 50;
    const colors = type === 'burst'
      ? ['#10B981', '#FCD34D', '#34D399', '#FFF']
      : ['#EF4444', '#F87171', '#FFF'];

    return {
      id: Math.random().toString(36).slice(2, 11),
      x: `${x}%`,
      y: `${y}%`,
      tx: Math.cos(angle) * velocity,
      ty: Math.sin(angle) * velocity,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: `${Math.random() * 10 + 10}px`,
      duration: 0.6 + Math.random() * 0.4,
      char: type === 'burst' ? ['✨', '🌟', '💥', ''][Math.floor(Math.random() * 4)] : '💢',
    };
  });
}

export default function App() {
  const [gameState, setGameState] = useState('start');
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [charGrid, setCharGrid] = useState([]);
  const [inputSlots, setInputSlots] = useState(buildEmptySlots());
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [status, setStatus] = useState('idle');
  const [hintsUsed, setHintsUsed] = useState(3);
  const [shakeLevel, setShakeLevel] = useState(0);
  const [flash, setFlash] = useState(false);
  const [particles, setParticles] = useState([]);

  const containerRef = useRef(null);

  const currentQuestion = currentQuestions[currentIndex];
  const canJudge = gameState === 'playing' && status === 'idle' && !inputSlots.includes(null);

  const initAudio = useCallback(() => {
    audio.init();
  }, []);

  const spawnParticles = useCallback((x, y, count, type = 'burst') => {
    const nextParticles = buildParticles(x, y, count, type);
    setParticles((previous) => [...previous, ...nextParticles]);
    window.setTimeout(() => {
      setParticles((previous) => previous.filter((item) => !nextParticles.some((candidate) => candidate.id === item.id)));
    }, 1000);
  }, []);

  const resetLevel = useCallback((word) => {
    setCharGrid(buildCharGrid(word, ALL_CHARS, GRID_SIZE));
    setInputSlots(buildEmptySlots());
    setStatus('idle');
    setTimeLeft(TIME_LIMIT);
  }, []);

  const triggerShake = useCallback((level) => {
    setShakeLevel(level);
    window.setTimeout(() => setShakeLevel(0), 500);
  }, []);

  const triggerFlash = useCallback(() => {
    setFlash(true);
    window.setTimeout(() => setFlash(false), 150);
  }, []);

  const proceedToNextLevel = useCallback(() => {
    setCurrentIndex((previous) => {
      const nextIndex = previous + 1;
      if (nextIndex < QUESTIONS_PER_GAME) {
        resetLevel(currentQuestions[nextIndex].word);
        return nextIndex;
      }
      audio.playWin();
      setGameState('end');
      return previous;
    });
  }, [currentQuestions, resetLevel]);

  const handleTimeOut = useCallback(() => {
    setStatus('timeout');
    audio.playTimeout();
    triggerShake(2);
    window.setTimeout(proceedToNextLevel, 1500);
  }, [proceedToNextLevel, triggerShake]);

  const startGame = useCallback(() => {
    initAudio();
    audio.playClick();
    const selected = selectQuestions(PERFECT_BANK, QUESTIONS_PER_GAME);
    setCurrentQuestions(selected);
    setCurrentIndex(0);
    setScore(0);
    setHintsUsed(3);
    resetLevel(selected[0].word);
    setGameState('playing');
  }, [initAudio, resetLevel]);

  const handleGridClick = useCallback((id, event) => {
    if (status !== 'idle' || inputSlots.includes(id)) {
      return;
    }

    initAudio();
    audio.playSelect();

    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const py = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
    spawnParticles(px, py, 5, 'click');

    const firstEmptyIndex = inputSlots.indexOf(null);
    if (firstEmptyIndex !== -1) {
      const nextSlots = [...inputSlots];
      nextSlots[firstEmptyIndex] = id;
      setInputSlots(nextSlots);
    }
  }, [initAudio, inputSlots, spawnParticles, status]);

  const handleSlotClick = useCallback((slotIndex) => {
    if (status !== 'idle' || inputSlots[slotIndex] === null) {
      return;
    }

    audio.playDeselect();
    const nextSlots = [...inputSlots];
    nextSlots[slotIndex] = null;
    setInputSlots(nextSlots);
  }, [inputSlots, status]);

  const handleHint = useCallback(() => {
    if (hintsUsed <= 0 || status !== 'idle' || !currentQuestion) {
      return;
    }

    audio.playClick();
    const { slotIndex, charId } = findHintPlacement(inputSlots, charGrid, currentQuestion.word);
    if (slotIndex !== -1 && charId !== undefined) {
      setHintsUsed((previous) => previous - 1);
      const nextSlots = [...inputSlots];
      nextSlots[slotIndex] = charId;
      setInputSlots(nextSlots);
    }
  }, [charGrid, currentQuestion, hintsUsed, inputSlots, status]);

  useGameTimer({
    gameState,
    status,
    currentIndex,
    onTick: (updater) => {
      setTimeLeft((previous) => {
        if (previous <= 6 && previous > 1) {
          audio.playTick();
        }
        return updater(previous);
      });
    },
    onExpire: handleTimeOut,
  });

  useEffect(() => {
    if (!canJudge || !currentQuestion) {
      return;
    }

    const currentWord = resolveCurrentWord(inputSlots, charGrid);
    if (currentWord === currentQuestion.word) {
      setStatus('correct');
      audio.playCorrect();
      triggerFlash();
      spawnParticles(50, 40, 40, 'burst');
      setScore((previous) => previous + 1);
      window.setTimeout(proceedToNextLevel, 1200);
    } else {
      setStatus('wrong');
      audio.playWrong();
      triggerShake(2);
      spawnParticles(50, 40, 20, 'wrong');
      window.setTimeout(() => {
        setInputSlots(buildEmptySlots());
        setStatus('idle');
      }, 800);
    }

  }, [canJudge, charGrid, currentQuestion, inputSlots, proceedToNextLevel, spawnParticles, triggerFlash, triggerShake]);

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 w-full h-[100dvh] bg-slate-950 flex flex-col items-center justify-center font-sans text-slate-100 touch-none select-none overflow-hidden ${
        shakeLevel === 2 ? 'animate-shake-hard' : shakeLevel === 1 ? 'animate-shake-light' : ''
      }`}
      style={{ WebkitTapHighlightColor: 'transparent' }}
    >
      <style>{`
        @keyframes particleAnim {
          0% { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(0) rotate(180deg); opacity: 0; }
        }
        @keyframes shakeHard {
          0%, 100% { transform: translate(0, 0) rotate(0); }
          10%, 30%, 50%, 70%, 90% { transform: translate(-10px, -5px) rotate(-2deg); }
          20%, 40%, 60%, 80% { transform: translate(10px, 5px) rotate(2deg); }
        }
        @keyframes shakeLight {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        .animate-shake-hard { animation: shakeHard 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        .animate-shake-light { animation: shakeLight 0.3s ease-in-out; }
        .hit-stop-flash {
          position: absolute; inset: 0; background: white; z-index: 999;
          animation: flashAnim 0.15s ease-out forwards; pointer-events: none;
        }
        @keyframes flashAnim {
          0% { opacity: 0.8; } 100% { opacity: 0; }
        }
      `}</style>

      {flash && <div className="hit-stop-flash" />}
      <Particles particles={particles} />
      <div className="absolute top-0 left-0 w-full h-[30vh] bg-gradient-to-b from-indigo-900/40 to-transparent pointer-events-none"></div>

      <div className="w-full max-w-md h-full flex flex-col justify-between p-3 relative z-10">
        {gameState === 'start' && <StartScreen onStart={startGame} />}
        {gameState === 'playing' && (
          <PlayingScreen
            currentIndex={currentIndex}
            currentQuestion={currentQuestion}
            timeLeft={timeLeft}
            hintsUsed={hintsUsed}
            status={status}
            inputSlots={inputSlots}
            charGrid={charGrid}
            onHint={handleHint}
            onSlotClick={handleSlotClick}
            onGridClick={handleGridClick}
          />
        )}
        {gameState === 'end' && <EndScreen score={score} onRestart={startGame} />}
      </div>
    </div>
  );
}