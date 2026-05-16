import { useEffect } from 'react';

export function useGameTimer({ gameState, status, currentIndex, onTick, onExpire }) {
  useEffect(() => {
    if (gameState !== 'playing' || status !== 'idle') {
      return undefined;
    }

    const timer = window.setInterval(() => {
      onTick((previous) => {
        if (previous <= 1) {
          window.clearInterval(timer);
          onExpire();
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [currentIndex, gameState, onExpire, onTick, status]);
}