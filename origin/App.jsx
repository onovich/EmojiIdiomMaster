import React, { useState, useEffect, useRef } from 'react';
import { Trophy, RotateCcw, Play, CheckCircle2, XCircle, Lightbulb, Timer, Zap } from 'lucide-react';

// ==========================================
// 强迫症严选题库：采用数组结构，严格保证 4 个 Emoji 与 4 个汉字的一一对应关系
// 绝对不乱序，绝对无汉字，绝对无牵强
// ==========================================
const PERFECT_BANK = [
  { emoji: ["🚶", "🐴", "👀", "🌸"], word: "走马观花" },
  { emoji: ["👉", "🦌", "🟰", "🐴"], word: "指鹿为马" },
  { emoji: ["🎨", "🐍", "➕", "🦶"], word: "画蛇添足" },
  { emoji: ["🦯", "👤", "🖐️", "🐘"], word: "盲人摸象" },
  { emoji: ["🛡️", "🌳", "⏳", "🐇"], word: "守株待兔" },
  { emoji: ["💀", "🐑", "🩹", "🏠"], word: "亡羊补牢" },
  { emoji: ["🗣️", "🐄", "🎸", "🎹"], word: "对牛弹琴" },
  { emoji: ["🦊", "🎭", "🐯", "👑"], word: "狐假虎威" },
  { emoji: ["🐭", "👁️", "📏", "💡"], word: "鼠目寸光" },
  { emoji: ["🐔", "🐶", "❌", "🕊️"], word: "鸡犬不宁" },
  { emoji: ["🐇", "💀", "🐶", "🍲"], word: "兔死狗烹" },
  { emoji: ["💧", "⬇️", "🪨", "⬆️"], word: "水落石出" },
  { emoji: ["🧘", "🕳️", "👀", "🌌"], word: "坐井观天" },
  { emoji: ["🙈", "👂", "🥷", "🔔"], word: "掩耳盗铃" },
  { emoji: ["⬆️", "🌱", "🤝", "📈"], word: "拔苗助长" },
  { emoji: ["🍷", "🏹", "🐍", "👤"], word: "杯弓蛇影" },
  { emoji: ["🏏", "🌿", "😱", "🐍"], word: "打草惊蛇" },
  { emoji: ["📄", "⬆️", "🗣️", "💂"], word: "纸上谈兵" },
  { emoji: ["🔨", "🍲", "⬇️", "🛶"], word: "破釜沉舟" },
  { emoji: ["🌿", "🌳", "💯", "💂"], word: "草木皆兵" },
  { emoji: ["🎣", "🐯", "🏃", "⛰️"], word: "调虎离山" },
  { emoji: ["🤾", "🧱", "🧲", "💎"], word: "抛砖引玉" },
  { emoji: ["💩", "💧", "🖐️", "🐟"], word: "浑水摸鱼" },
  { emoji: ["➡️", "🖐️", "🚶", "🐑"], word: "顺手牵羊" },
  { emoji: ["🥷", "🌌", "🔄", "☀️"], word: "偷天换日" },
  { emoji: ["⛓️", "🌳", "👐", "🌸"], word: "铁树开花" },
  { emoji: ["🐦", "🐥", "❌", "🔊"], word: "鸦雀无声" },
  { emoji: ["🐔", "✈️", "🐶", "🦘"], word: "鸡飞狗跳" },
  { emoji: ["🐺", "👅", "🐯", "🤤"], word: "狼吞虎咽" },
  { emoji: ["👻", "😭", "🐺", "🗣️"], word: "鬼哭狼嚎" },
  { emoji: ["🐉", "🐴", "🧚", "👼"], word: "龙马精神" },
  { emoji: ["🦩", "🧍", "🐔", "👪"], word: "鹤立鸡群" },
  { emoji: ["🔪", "🐔", "⚠️", "🐵"], word: "杀鸡儆猴" },
  { emoji: ["🦯", "👤", "🙈", "🐴"], word: "盲人瞎马" },
  { emoji: ["🦊", "👬", "🐶", "🤝"], word: "狐朋狗友" },
  { emoji: ["🐶", "😰", "🦘", "🧱"], word: "狗急跳墙" },
  { emoji: ["🐷", "🐶", "❌", "⬇️"], word: "猪狗不如" },
  { emoji: ["🐦", "🗣️", "🌸", "👃"], word: "鸟语花香" },
  { emoji: ["🐟", "👁️", "🌪️", "🦪"], word: "鱼目混珠" },
  { emoji: ["🦗", "💪", "🛑", "🚗"], word: "螳臂当车" },
  { emoji: ["🐍", "🐭", "1️⃣", "🕳️"], word: "蛇鼠一窝" },
  { emoji: ["✈️", "🦋", "🏃", "🔥"], word: "飞蛾扑火" },
  { emoji: ["🦐", "💂", "🦀", "🎖️"], word: "虾兵蟹将" },
  { emoji: ["🏇", "🐯", "😓", "⬇️"], word: "骑虎难下" },
  { emoji: ["🦊", "🐇", "3️⃣", "🕳️"], word: "狡兔三窟" },
  { emoji: ["🤪", "🐦", "1️⃣", "✈️"], word: "笨鸟先飞" },
  { emoji: ["🫀", "🤏", "🟰", "🐭"], word: "胆小如鼠" },
  { emoji: ["😤", "💪", "⛰️", "🌊"], word: "气壮山河" },
  { emoji: ["💧", "⬇️", "🪨", "🕳️"], word: "水滴石穿" },
  { emoji: ["🔥", "🌳", "🥈", "🌸"], word: "火树银花" },
  { emoji: ["🌬️", "✌️", "☀️", "💃"], word: "风和日丽" },
  { emoji: ["🌊", "↔️", "🌌", "☁️"], word: "海阔天空" },
  { emoji: ["🪨", "💔", "🌌", "😱"], word: "石破天惊" },
  { emoji: ["🧊", "🌌", "❄️", "🌍"], word: "冰天雪地" },
  { emoji: ["😄", "🌌", "🥳", "🌍"], word: "欢天喜地" },
  { emoji: ["🌸", "🗣️", "🍫", "💬"], word: "花言巧语" },
  { emoji: ["🍬", "🗣️", "🍯", "💬"], word: "甜言蜜语" },
  { emoji: ["😟", "🤨", "😖", "😐"], word: "愁眉苦脸" },
  { emoji: ["😜", "🎭", "😄", "😐"], word: "嬉皮笑脸" },
  { emoji: ["👁️", "😳", "👄", "😶"], word: "目瞪口呆" },
  { emoji: ["🗣️", "🏋️", "🦶", "🪶"], word: "头重脚轻" },
  { emoji: ["🖐️", "🏃", "🦶", "🌪️"], word: "手忙脚乱" },
  { emoji: ["❤️", "📏", "👄", "⚡"], word: "心直口快" },
  { emoji: ["🫀", "🟢", "🤝", "🔦"], word: "肝胆相照" },
  { emoji: ["😟", "🤨", "❌", "👐"], word: "愁眉不展" },
  { emoji: ["🤨", "✈️", "🎨", "💃"], word: "眉飞色舞" },
  { emoji: ["👄", "💀", "🦷", "🥶"], word: "唇亡齿寒" },
  { emoji: ["👄", "🦷", "🔪", "🦷"], word: "咬牙切齿" },
  { emoji: ["🙈", "👤", "👂", "👁️"], word: "掩人耳目" },
  { emoji: ["😤", "👉", "🤲", "👃"], word: "嗤之以鼻" },
  { emoji: ["🪒", "👁️", "🤝", "👀"], word: "刮目相看" },
  { emoji: ["1️⃣", "🪡", "👀", "🩸"], word: "一针见血" },
  { emoji: ["2️⃣", "🎭", "3️⃣", "🔪"], word: "两面三刀" },
  { emoji: ["4️⃣", "💔", "5️⃣", "✂️"], word: "四分五裂" },
  { emoji: ["7️⃣", "⬆️", "8️⃣", "⬇️"], word: "七上八下" },
  { emoji: ["9️⃣", "🐄", "1️⃣", "🪶"], word: "九牛一毛" },
  { emoji: ["🔟", "💯", "🔟", "👍"], word: "十全十美" },
  { emoji: ["💯", "🔫", "💯", "🎯"], word: "百发百中" },
  { emoji: ["👄", "🔫", "👅", "🗡️"], word: "唇枪舌剑" },
  { emoji: ["🧊", "❄️", "🧠", "💡"], word: "冰雪聪明" },
  { emoji: ["👄", "🍯", "🫄", "🗡️"], word: "口蜜腹剑" },
  { emoji: ["😄", "📦", "🙈", "🔪"], word: "笑里藏刀" },
  { emoji: ["1️⃣", "🏹", "2️⃣", "🦅"], word: "一箭双雕" },
  { emoji: ["🩸", "👄", "💦", "👤"], word: "血口喷人" },
  { emoji: ["🧣", "⬆️", "➕", "🌸"], word: "锦上添花" },
  { emoji: ["⬇️", "🕳️", "⬇️", "🪨"], word: "落井下石" },
  { emoji: ["🏃", "🔥", "🏏", "💰"], word: "趁火打劫" },
  { emoji: ["🐇", "💀", "🦊", "😭"], word: "兔死狐悲" },
  { emoji: ["✈️", "🦅", "🚶", "🐶"], word: "飞鹰走狗" },
  { emoji: ["🐦", "❌", "🏹", "📦"], word: "鸟尽弓藏" },
  { emoji: ["🐷", "👬", "🐶", "🤝"], word: "猪朋狗友" },
  { emoji: ["🐄", "👻", "🐍", "👼"], word: "牛鬼蛇神" },
  { emoji: ["🐯", "👀", "👁️", "👁️"], word: "虎视眈眈" },
  { emoji: ["🦅", "🐛", "🤏", "🛠️"], word: "雕虫小技" },
  { emoji: ["🐉", "🤼", "🐯", "🥊"], word: "龙争虎斗" },
  { emoji: ["⬇️", "🐟", "⬇️", "🦆"], word: "沉鱼落雁" },
  { emoji: ["🙈", "🌙", "😳", "🌸"], word: "闭月羞花" },
  { emoji: ["🚪", "🆗", "🕸️", "🐦"], word: "门可罗雀" }
];

// 提取字库用于下方键盘
const ALL_CHARS = Array.from(new Set(PERFECT_BANK.map(item => item.word).join('').split('')));

const QUESTIONS_PER_GAME = 10;
const GRID_SIZE = 20; // 5x4 布局
const TIME_LIMIT = 30; // 30秒倒计时

// ==========================================
// 音效引擎 (Web Audio API 合成器)
// ==========================================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.initialized = false;
  }
  init() {
    if (!this.initialized) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.initialized = true;
    }
  }
  playTone(freq, type, duration, vol = 0.1, slideFreq = null) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (slideFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideFreq, this.ctx.currentTime + duration);
    }
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }
  playClick() { this.playTone(800, 'sine', 0.05, 0.1); }
  playSelect() { this.playTone(1200, 'square', 0.08, 0.05); }
  playDeselect() { this.playTone(400, 'square', 0.08, 0.05); }
  playCorrect() {
    this.playTone(523.25, 'sine', 0.2, 0.1); 
    setTimeout(() => this.playTone(659.25, 'sine', 0.2, 0.1), 50); 
    setTimeout(() => this.playTone(783.99, 'sine', 0.4, 0.1), 100); 
    setTimeout(() => this.playTone(1046.50, 'sine', 0.6, 0.15), 150); 
  }
  playWrong() {
    this.playTone(150, 'sawtooth', 0.3, 0.2, 100);
    setTimeout(() => this.playTone(100, 'sawtooth', 0.4, 0.2, 50), 100);
  }
  playTimeout() {
    this.playTone(200, 'triangle', 0.5, 0.2, 50);
  }
  playTick() {
    this.playTone(1000, 'square', 0.02, 0.02);
  }
  playWin() {
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 'square', 0.4, 0.1), i * 150);
    });
  }
}
const audio = new AudioEngine();

// ==========================================
// 粒子系统组件
// ==========================================
const Particles = ({ particles }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full font-bold"
          style={{
            left: p.x, top: p.y,
            color: p.color,
            fontSize: p.size,
            textShadow: '0 0 10px currentColor',
            transform: `translate(-50%, -50%)`,
            animation: `particleAnim ${p.duration}s cubic-bezier(0.25, 1, 0.5, 1) forwards`,
            '--tx': `${p.tx}px`, '--ty': `${p.ty}px`,
          }}
        >
          {p.char || '✨'}
        </div>
      ))}
    </div>
  );
};

// ==========================================
// 主应用
// ==========================================
export default function App() {
  const [gameState, setGameState] = useState('start');
  const [currentQuestions, setCurrentQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  
  const [charGrid, setCharGrid] = useState([]);
  const [inputSlots, setInputSlots] = useState([null, null, null, null]);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  
  const [status, setStatus] = useState('idle');
  const [hintsUsed, setHintsUsed] = useState(3);
  
  const [shakeLevel, setShakeLevel] = useState(0); 
  const [flash, setFlash] = useState(false); 
  const [particles, setParticles] = useState([]);
  
  const containerRef = useRef(null);

  const initAudio = () => audio.init();
  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  const spawnParticles = (x, y, count, type = 'burst') => {
    const newParticles = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.5);
      const velocity = type === 'burst' ? 50 + Math.random() * 150 : 20 + Math.random() * 50;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      const colors = type === 'burst' ? ['#10B981', '#FCD34D', '#34D399', '#FFF'] : ['#EF4444', '#F87171', '#FFF'];
      
      return {
        id: Math.random().toString(36).substr(2, 9),
        x: x + '%', y: y + '%',
        tx, ty,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 10 + 10 + 'px',
        duration: 0.6 + Math.random() * 0.4,
        char: type === 'burst' ? ['✨', '🌟', '💥', ''][Math.floor(Math.random() * 4)] : '💢'
      };
    });
    setParticles(prev => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles(prev => prev.filter(p => !newParticles.find(np => np.id === p.id)));
    }, 1000);
  };

  const generateLevel = (word) => {
    const targetChars = word.split('');
    let distractors = [];
    while (distractors.length < GRID_SIZE - 4) {
      const randomChar = ALL_CHARS[Math.floor(Math.random() * ALL_CHARS.length)];
      if (!targetChars.includes(randomChar) && !distractors.includes(randomChar)) distractors.push(randomChar);
    }
    const combined = shuffleArray([...targetChars, ...distractors]);
    setCharGrid(combined.map((char, index) => ({ id: index, char })));
    setInputSlots([null, null, null, null]);
    setStatus('idle');
    setTimeLeft(TIME_LIMIT);
  };

  const startGame = () => {
    initAudio();
    audio.playClick();
    const selected = shuffleArray(PERFECT_BANK).slice(0, QUESTIONS_PER_GAME);
    setCurrentQuestions(selected);
    setCurrentIndex(0);
    setScore(0);
    setHintsUsed(3);
    generateLevel(selected[0].word);
    setGameState('playing');
  };

  useEffect(() => {
    if (gameState !== 'playing' || status !== 'idle') return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 6 && prev > 1) audio.playTick(); 
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState, status, currentIndex]);

  const handleTimeOut = () => {
    setStatus('timeout');
    audio.playTimeout();
    triggerShake(2);
    setTimeout(proceedToNextLevel, 1500);
  };

  const handleGridClick = (id, event) => {
    if (status !== 'idle' || inputSlots.includes(id)) return;
    initAudio();
    audio.playSelect();
    
    const rect = event.target.getBoundingClientRect();
    const px = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const py = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
    spawnParticles(px, py, 5, 'click');

    const firstEmptyIndex = inputSlots.indexOf(null);
    if (firstEmptyIndex !== -1) {
      const newSlots = [...inputSlots];
      newSlots[firstEmptyIndex] = id;
      setInputSlots(newSlots);
    }
  };

  const handleSlotClick = (slotIndex) => {
    if (status !== 'idle' || inputSlots[slotIndex] === null) return;
    audio.playDeselect();
    const newSlots = [...inputSlots];
    newSlots[slotIndex] = null;
    setInputSlots(newSlots);
  };

  const triggerShake = (level) => {
    setShakeLevel(level);
    setTimeout(() => setShakeLevel(0), 500);
  };

  const triggerFlash = () => {
    setFlash(true);
    setTimeout(() => setFlash(false), 150);
  };

  useEffect(() => {
    if (gameState !== 'playing' || status !== 'idle' || inputSlots.includes(null)) return;

    const currentWord = inputSlots.map(id => charGrid[id].char).join('');
    const targetWord = currentQuestions[currentIndex].word;

    if (currentWord === targetWord) {
      setStatus('correct');
      audio.playCorrect();
      triggerFlash();
      spawnParticles(50, 40, 40, 'burst'); 
      setScore(prev => prev + 1);
      setTimeout(proceedToNextLevel, 1200);
    } else {
      setStatus('wrong');
      audio.playWrong();
      triggerShake(2);
      spawnParticles(50, 40, 20, 'wrong');
      setTimeout(() => {
        setInputSlots([null, null, null, null]);
        setStatus('idle');
      }, 800); 
    }
  }, [inputSlots, status, gameState]);

  const proceedToNextLevel = () => {
    if (currentIndex + 1 < QUESTIONS_PER_GAME) {
      setCurrentIndex(prev => prev + 1);
      generateLevel(currentQuestions[currentIndex + 1].word);
    } else {
      audio.playWin();
      setGameState('end');
    }
  };

  const handleHint = () => {
    if (hintsUsed <= 0 || status !== 'idle') return;
    audio.playClick();
    const targetWordChars = currentQuestions[currentIndex].word.split('');
    let slotToFill = -1;
    let correctId = -1;

    for (let i = 0; i < 4; i++) {
      if (inputSlots[i] === null || charGrid[inputSlots[i]].char !== targetWordChars[i]) {
        slotToFill = i;
        correctId = charGrid.find(item => item.char === targetWordChars[i] && !inputSlots.includes(item.id))?.id;
        break;
      }
    }
    if (slotToFill !== -1 && correctId !== undefined) {
      setHintsUsed(prev => prev - 1);
      const newSlots = [...inputSlots];
      newSlots[slotToFill] = correctId;
      setInputSlots(newSlots);
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 w-full h-[100dvh] bg-slate-950 flex flex-col items-center justify-center font-sans text-slate-100 touch-none select-none overflow-hidden
        ${shakeLevel === 2 ? 'animate-shake-hard' : shakeLevel === 1 ? 'animate-shake-light' : ''}
      `}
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
        
        {/* ================= START SCREEN ================= */}
        {gameState === 'start' && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-10 animate-in fade-in zoom-in duration-500">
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
              onClick={startGame}
              className="w-full max-w-[80%] bg-gradient-to-b from-indigo-500 to-purple-700 hover:to-purple-600 text-white py-4 rounded-2xl font-black text-2xl tracking-widest shadow-[0_0_40px_rgba(99,102,241,0.6)] border-b-4 border-purple-900 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 mt-8"
            >
              <Play className="w-8 h-8" fill="currentColor" />
              开 战
            </button>
          </div>
        )}

        {/* ================= PLAYING SCREEN ================= */}
        {gameState === 'playing' && (
          <div className="flex-1 flex flex-col w-full h-full pb-2">
            
            {/* Header */}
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
                onClick={handleHint}
                disabled={hintsUsed === 0 || status !== 'idle'}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-bold border-b-2 active:border-b-0 active:translate-y-px transition-all ${hintsUsed > 0 ? 'bg-amber-500/20 text-amber-400 border-amber-600/50' : 'bg-slate-800 text-slate-600 border-slate-800 opacity-50'}`}
              >
                <Lightbulb className="w-4 h-4" /> 提示({hintsUsed})
              </button>
            </div>

            {/* 四宫格 Emoji 展示区 (严格对位) */}
            <div className="flex-1 max-h-[25dvh] w-full flex items-center justify-center gap-2 md:gap-4 px-2 my-2">
              {currentQuestions[currentIndex]?.emoji.map((emojiChar, idx) => (
                <div 
                  key={idx} 
                  className="flex-1 aspect-square max-h-[100px] max-w-[100px] flex items-center justify-center bg-slate-800/80 rounded-2xl border border-slate-700 shadow-lg relative overflow-hidden"
                >
                   <div className="absolute inset-0 bg-gradient-to-b from-slate-700/50 to-transparent"></div>
                   <span className="text-4xl md:text-5xl lg:text-6xl filter drop-shadow-md z-10 transform transition-transform hover:scale-110">
                     {emojiChar}
                   </span>
                </div>
              ))}
            </div>

            {/* 下方四个输入框 (严格对应上方四宫格) */}
            <div className={`h-[15dvh] min-h-[80px] w-full grid grid-cols-4 gap-2 md:gap-4 my-2 px-2 relative z-20`}>
              {inputSlots.map((id, index) => (
                <button
                  key={index}
                  onClick={() => handleSlotClick(index)}
                  className={`relative w-full h-full rounded-2xl text-3xl md:text-4xl font-black flex items-center justify-center transition-all duration-200 border-b-4 md:border-b-8
                    ${id !== null 
                      ? status === 'correct' ? 'bg-emerald-500 text-white border-emerald-700 shadow-[0_0_20px_rgba(16,185,129,0.8)] scale-110 z-30'
                      : status === 'wrong' ? 'bg-rose-600 text-white border-rose-800 scale-95 opacity-80'
                      : 'bg-indigo-500 text-white border-indigo-700 shadow-[0_5px_15px_rgba(99,102,241,0.4)]'
                      : status === 'timeout' ? 'bg-rose-950/50 border-rose-900'
                      : 'bg-slate-800 text-transparent border-slate-700 shadow-inner'
                    }`}
                >
                  {id !== null ? charGrid.find(item => item.id === id)?.char : ''}
                </button>
              ))}

              {/* Status Overlay */}
              {status !== 'idle' && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                  {status === 'correct' ? (
                    <CheckCircle2 className="w-24 h-24 text-emerald-400 drop-shadow-[0_0_20px_rgba(16,185,129,0.8)] animate-in zoom-in duration-200" />
                  ) : status === 'timeout' ? (
                    <div className="bg-rose-600 text-white text-3xl font-black px-6 py-2 rounded-full border-4 border-rose-400 shadow-[0_0_30px_rgba(225,29,72,0.8)] transform -rotate-12 animate-pulse">
                      超时！
                    </div>
                  ) : (
                    <XCircle className="w-24 h-24 text-rose-500 drop-shadow-[0_0_20px_rgba(225,29,72,0.8)] animate-in zoom-in duration-200" />
                  )}
                </div>
              )}
            </div>

            {/* Keyboard Grid */}
            <div className="h-[40dvh] w-full grid grid-cols-5 gap-1.5 md:gap-2 content-end pb-1 relative z-20 px-1">
              {charGrid.map((item) => {
                const isUsed = inputSlots.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={(e) => handleGridClick(item.id, e)}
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
        )}

        {/* ================= END SCREEN ================= */}
        {gameState === 'end' && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-in fade-in slide-in-from-bottom-10 duration-500">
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
                {score === 10 ? "全对！严选版也能满分，太强了！ 👑" :
                 score >= 7 ? "实力非凡，你的联想能力很棒！ 🌟" :
                 score >= 4 ? "身手敏捷，但还需修炼！ ⚔️" :
                 "没关系，这版的逻辑非常严密，再试一次！ 🔄"}
              </p>
            </div>

            <button 
              onClick={startGame}
              className="w-full max-w-[80%] bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-2xl font-black text-2xl border-b-4 border-indigo-900 active:border-b-0 active:translate-y-1 transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(79,70,229,0.4)]"
            >
              <RotateCcw className="w-8 h-8" />
              重新挑战
            </button>
          </div>
        )}

      </div>
    </div>
  );
}