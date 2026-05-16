import { Play, Zap } from 'lucide-react';

export function StartScreen({ onStart }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-10">
      <div className="relative">
        <div className="text-8xl md:text-9xl drop-shadow-[0_0_30px_rgba(244,63,94,0.6)] animate-bounce">🎯</div>
        <Zap className="absolute -bottom-4 -right-4 w-16 h-16 text-yellow-400 drop-shadow-lg" />
      </div>

      <div className="text-center space-y-2">
        <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 drop-shadow-md">
          对位强迫症版
        </h1>
        <p className="text-indigo-200/80 font-medium tracking-widest text-sm mt-4 bg-slate-900/50 py-1 px-3 rounded-full border border-slate-800">
          严格字字对应 / 绝对不含汉字
        </p>
      </div>

      <button
        onClick={onStart}
        className="w-full max-w-[80%] bg-gradient-to-b from-indigo-500 to-purple-700 hover:to-purple-600 text-white py-4 rounded-2xl font-black text-2xl tracking-widest shadow-[0_0_40px_rgba(99,102,241,0.6)] border-b-4 border-purple-900 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 mt-8"
      >
        <Play className="w-8 h-8" fill="currentColor" />
        开 战
      </button>
    </div>
  );
}