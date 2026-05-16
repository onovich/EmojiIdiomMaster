import { RotateCcw, Trophy, XCircle } from 'lucide-react';

export function EndScreen({ score, onRestart }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center space-y-8">
      <div className="relative">
        {score >= 8 ? (
          <Trophy className="w-32 h-32 text-yellow-400 drop-shadow-[0_0_40px_rgba(250,204,21,0.6)]" />
        ) : (
          <XCircle className="w-32 h-32 text-rose-500 drop-shadow-[0_0_40px_rgba(225,29,72,0.6)]" />
        )}
        <div className="absolute -bottom-4 -right-4 bg-indigo-600 text-white w-14 h-14 flex items-center justify-center rounded-full font-black text-2xl border-4 border-slate-950 shadow-lg">
          {score}
        </div>
      </div>

      <div className="text-center space-y-2">
        <h2 className="text-4xl font-black text-white">结算报告</h2>
        <p className="text-slate-400 text-lg px-4">
          {score === 10 ? '全对！严选版也能满分，太强了！ 👑'
            : score >= 7 ? '实力非凡，你的联想能力很棒！ 🌟'
            : score >= 4 ? '身手敏捷，但还需修炼！ ⚔️'
            : '没关系，这版的逻辑非常严密，再试一次！ 🔄'}
        </p>
      </div>

      <button
        onClick={onRestart}
        className="w-full max-w-[80%] bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-black text-2xl border-b-4 border-indigo-900 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(79,70,229,0.4)]"
      >
        <RotateCcw className="w-8 h-8" />
        重新挑战
      </button>
    </div>
  );
}