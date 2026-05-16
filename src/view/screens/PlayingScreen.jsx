import {
  CheckCircle2,
  Lightbulb,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';

export function PlayingScreen({
  currentIndex,
  currentQuestion,
  timeLeft,
  hintsUsed,
  status,
  inputSlots,
  charGrid,
  onHint,
  onSlotClick,
  onGridClick,
}) {
  return (
    <div className="flex-1 flex flex-col w-full h-full pb-2">
      <div className="h-[8dvh] min-h-[40px] flex items-center justify-between px-2 w-full shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 flex items-center gap-2 shadow-inner text-sm font-bold">
            <Trophy className="w-4 h-4 text-yellow-500" /> {currentIndex + 1}/10
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-lg transition-colors duration-300 ${timeLeft <= 5 ? 'bg-rose-500/20 text-rose-500 animate-pulse' : 'bg-slate-800 text-emerald-400 border border-slate-700'}`}>
            <Timer className="w-5 h-5" /> {timeLeft}s
          </div>
        </div>

        <button
          onClick={onHint}
          disabled={hintsUsed === 0 || status !== 'idle'}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-bold border-b-2 active:border-b-0 active:translate-y-px transition-all ${hintsUsed > 0 ? 'bg-amber-500/20 text-amber-400 border-amber-600/50' : 'bg-slate-800 text-slate-600 border-slate-800 opacity-50'}`}
        >
          <Lightbulb className="w-4 h-4" /> 提示({hintsUsed})
        </button>
      </div>

      <div className="flex-1 max-h-[25dvh] w-full flex items-center justify-center gap-2 md:gap-4 px-2 my-2">
        {currentQuestion?.emoji.map((emojiChar, index) => (
          <div
            key={index}
            className="flex-1 aspect-square max-h-[100px] max-w-[100px] flex items-center justify-center bg-slate-800/80 rounded-2xl border border-slate-700 shadow-lg relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-slate-700/50 to-transparent"></div>
            <span className="text-4xl md:text-5xl lg:text-6xl filter drop-shadow-md z-10 transform transition-transform hover:scale-110">
              {emojiChar}
            </span>
          </div>
        ))}
      </div>

      <div className="h-[15dvh] min-h-[80px] w-full grid grid-cols-4 gap-2 md:gap-4 my-2 px-2 relative z-20">
        {inputSlots.map((id, index) => (
          <button
            key={index}
            onClick={() => onSlotClick(index)}
            className={`relative w-full h-full rounded-2xl text-3xl md:text-4xl font-black flex items-center justify-center transition-all duration-200 border-b-4 md:border-b-8
              ${id !== null
                ? status === 'correct' ? 'bg-emerald-500 text-white border-emerald-700 shadow-[0_0_20px_rgba(16,185,129,0.8)] scale-110 z-30'
                : status === 'wrong' ? 'bg-rose-600 text-white border-rose-800 scale-95 opacity-80'
                : 'bg-indigo-500 text-white border-indigo-700 shadow-[0_5px_15px_rgba(99,102,241,0.4)]'
                : status === 'timeout' ? 'bg-rose-950/50 border-rose-900'
                : 'bg-slate-800 text-transparent border-slate-700 shadow-inner'
              }`}
          >
            {id !== null ? charGrid.find((item) => item.id === id)?.char : ''}
          </button>
        ))}

        {status !== 'idle' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
            {status === 'correct' ? (
              <CheckCircle2 className="w-24 h-24 text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.8)]" />
            ) : status === 'timeout' ? (
              <div className="bg-rose-600 text-white text-3xl font-black px-6 py-2 rounded-full border-4 border-rose-400 shadow-[0_0_30px_rgba(225,29,72,0.8)] transform -rotate-12 animate-pulse">
                超时！
              </div>
            ) : (
              <XCircle className="w-24 h-24 text-rose-500 drop-shadow-[0_0_20px_rgba(225,29,72,0.8)]" />
            )}
          </div>
        )}
      </div>

      <div className="h-[40dvh] w-full grid grid-cols-5 gap-1.5 md:gap-2 content-end pb-1 relative z-20 px-1">
        {charGrid.map((item) => {
          const isUsed = inputSlots.includes(item.id);
          return (
            <button
              key={item.id}
              onClick={(event) => onGridClick(item.id, event)}
              disabled={isUsed || status !== 'idle'}
              className={`w-full h-full rounded-xl text-xl md:text-2xl font-bold flex items-center justify-center transition-all duration-100 touch-manipulation
                ${isUsed
                  ? 'bg-slate-800 text-slate-600 border border-slate-700 shadow-none scale-90 opacity-30'
                  : 'bg-slate-700 text-slate-100 border-b-4 border-slate-900 shadow-md hover:bg-slate-600 active:scale-95 active:border-b-0 active:translate-y-1'
                }`}
            >
              {item.char}
            </button>
          );
        })}
      </div>
    </div>
  );
}