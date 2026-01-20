
import React, { useState, useEffect, useRef } from 'react';
import { GameMode, Language } from './types';
import { GameScreen } from './components/GameScreen';
import { audioService } from './services/audioService';
import { adService } from './services/adService';
import { UI_STRINGS } from './constants';

const GameLogo: React.FC = () => {
  return (
    <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] animate-float flex items-center justify-center drop-shadow-[0_20px_20px_rgba(0,0,0,0.15)]">
      <svg viewBox="0 0 500 500" className="w-full h-full">
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" />
            <feOffset dx="0" dy="4" />
            <feComponentTransfer><feFuncA type="linear" slope="0.3"/></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          
          <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{stopColor: '#ffffff'}} />
            <stop offset="100%" style={{stopColor: '#f0f9ff'}} />
          </linearGradient>

          <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#fbbf24'}} />
            <stop offset="100%" style={{stopColor: '#f97316'}} />
          </linearGradient>

          {/* تدرجات الحروف */}
          <linearGradient id="blueGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#7dd3fc"/><stop offset="100%" stopColor="#0284c7"/></linearGradient>
          <linearGradient id="yellowGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#fbef5a"/><stop offset="100%" stopColor="#f59e0b"/></linearGradient>
          <linearGradient id="greenGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#a3e635"/><stop offset="100%" stopColor="#4d7c0f"/></linearGradient>
          <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#fb923c"/><stop offset="100%" stopColor="#c2410c"/></linearGradient>
        </defs>

        {/* السحابة الخلفية الكبيرة */}
        <g transform="translate(50, 80)">
          <path d="M100,50 Q150,0 200,50 Q250,20 300,60 Q380,60 380,120 Q380,180 320,200 Q350,260 280,280 Q200,320 120,280 Q40,280 40,200 Q0,150 40,100 Q40,40 100,50" 
                fill="url(#cloudGrad)" stroke="url(#borderGrad)" strokeWidth="12" filter="url(#shadow)" />
        </g>

        {/* قطرات الماء والفقاعات */}
        <circle cx="250" cy="80" r="15" fill="#38bdf8" opacity="0.6" />
        <path d="M240,60 Q250,20 260,60 Z" fill="#38bdf8" opacity="0.8" />
        <circle cx="420" cy="250" r="12" fill="#4ade80" opacity="0.5" />
        <circle cx="90" cy="350" r="10" fill="#fb923c" opacity="0.5" />

        {/* نجوم */}
        <path d="M150,70 L155,85 L170,85 L158,95 L162,110 L150,100 L138,110 L142,95 L130,85 L145,85 Z" fill="#fbbf24" className="animate-pulse" />
        <path d="M380,120 L385,135 L400,135 L388,145 L392,160 L380,150 L368,160 L372,145 L360,135 L375,135 Z" fill="#fbbf24" className="animate-pulse" style={{animationDelay: '0.5s'}} />

        {/* كلمة Kids */}
        <g transform="translate(120, 150)" filter="url(#shadow)">
          {/* K */}
          <path d="M0,80 L20,80 L20,0 L0,0 Z M20,40 L50,0 L75,0 L40,45 L75,90 L50,90 Z" fill="url(#blueGrad)" stroke="white" strokeWidth="4" />
          {/* i */}
          <g transform="translate(85, 0)">
            <circle cx="10" cy="10" r="12" fill="url(#yellowGrad)" stroke="white" strokeWidth="4" />
            <rect x="0" y="30" width="20" height="60" rx="10" fill="url(#yellowGrad)" stroke="white" strokeWidth="4" />
          </g>
          {/* d */}
          <g transform="translate(120, 0)">
            <path d="M40,0 L60,0 L60,90 L40,90 Q0,90 0,45 Q0,0 40,0 Z" fill="url(#greenGrad)" stroke="white" strokeWidth="4" transform="rotate(180 30 45)" />
          </g>
          {/* s */}
          <g transform="translate(190, 0)">
            <path d="M0,70 Q0,90 30,90 Q60,90 60,70 Q60,55 30,45 Q0,35 0,20 Q0,0 30,0 Q60,0 60,20" fill="url(#orangeGrad)" stroke="white" strokeWidth="4" fillRule="evenodd" />
          </g>
        </g>

        {/* كلمة Fun */}
        <g transform="translate(150, 260)" filter="url(#shadow)">
          {/* F */}
          <path d="M0,0 L60,0 L60,20 L20,20 L20,40 L50,40 L50,60 L20,60 L20,90 L0,90 Z" fill="url(#yellowGrad)" stroke="white" strokeWidth="4" />
          {/* u */}
          <g transform="translate(75, 0)">
            <path d="M0,0 L20,0 L20,60 Q20,85 45,85 Q70,85 70,60 L70,0 L90,0 L90,60 Q90,110 45,110 Q0,110 0,60 Z" fill="url(#greenGrad)" stroke="white" strokeWidth="4" scale="0.85" />
          </g>
          {/* n */}
          <g transform="translate(160, 0)">
             <path d="M0,90 L0,20 Q0,0 30,0 Q60,0 60,20 L60,90 L40,90 L40,25 Q40,15 30,15 Q20,15 20,25 L20,90 Z" fill="url(#blueGrad)" stroke="white" strokeWidth="4" />
          </g>
        </g>
      </svg>
    </div>
  );
};

const App: React.FC = () => {
  const [mode, setMode] = useState<GameMode>(GameMode.HOME);
  const [lang, setLang] = useState<Language>(Language.AR);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [musicEnabled, setMusicEnabled] = useState(() => {
    const saved = localStorage.getItem('musicEnabled');
    return saved === null ? true : saved === 'true';
  });

  useEffect(() => {
    adService.initialize().then(() => {
      adService.showBanner();
    });

    const handleStatus = () => {
      if (navigator.onLine) adService.showBanner();
      else adService.hideBanner();
    };

    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('musicEnabled', String(musicEnabled));
    if (audioRef.current) {
      if (musicEnabled) {
        audioRef.current.volume = 0.15;
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
    }
  }, [musicEnabled]);

  const strings = UI_STRINGS[lang];

  const handleGameSelect = (newMode: GameMode) => {
    setMode(newMode);
    audioService.speak(strings.letsPlay, lang);
  };

  const renderHome = () => (
    <div className={`flex flex-col items-center justify-center h-full w-full px-6 py-4 text-center transition-all ${lang === Language.AR ? 'rtl' : 'ltr'}`}>
      <div className="absolute top-8 left-0 right-0 px-8 flex justify-between items-center w-full z-20">
         <div className="flex gap-4">
           <button onClick={() => setMusicEnabled(!musicEnabled)} className={`p-4 rounded-full shadow-kids transition-all active:shadow-kids-active ${musicEnabled ? 'bg-yellow-400 text-white' : 'bg-gray-400 text-gray-200'}`}>
             {musicEnabled ? <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z"></path></svg>
             : <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20"><path d="M15.354 3.343a1 1 0 010 1.414l-2.121 2.121m-1.414 1.414l-2.122 2.122m-1.414 1.414l-2.121 2.121M3 7h3.586l3.707-3.707A1 1 0 0112 4v12a1 1 0 01-1.707.707L6.586 13H3a1 1 0 01-1-1V8a1 1 0 011-1z"></path></svg>}
           </button>
           <button onClick={() => {
             const newLang = lang === Language.AR ? Language.EN : Language.AR;
             setLang(newLang);
             audioService.speak(newLang === Language.AR ? "العربية" : "English", newLang);
           }} className="p-4 rounded-full shadow-kids bg-white border-2 border-sky-200 text-sky-600 font-bold text-xl active:shadow-kids-active">{lang === Language.AR ? 'EN' : 'AR'}</button>
         </div>
      </div>
      
      {/* الشعار المطور المطابق للصورة */}
      <div className="mb-2 mt-4"><GameLogo /></div>
      
      <h1 className="text-4xl md:text-5xl font-black text-sky-600 mb-8 drop-shadow-sm tracking-wide" style={{ fontFamily: 'Cairo, sans-serif' }}>
        {lang === Language.AR ? 'مَرْحُ الأَطْفَالِ' : 'KIDS FUN'}
      </h1>

      <div className="grid grid-cols-2 gap-6 w-full max-w-2xl px-4 pb-24">
        <button onClick={() => handleGameSelect(GameMode.LETTERS)} className="aspect-square bg-orange-400 rounded-[2.5rem] shadow-kids active:shadow-kids-active flex flex-col items-center justify-center border-4 border-white group transition-all">
          <span className="text-7xl md:text-8xl text-white group-hover:scale-110 transition-transform">{lang === Language.AR ? 'أ' : 'A'}</span>
          <span className="text-xl md:text-2xl font-bold text-white mt-2">{strings.letters}</span>
        </button>
        <button onClick={() => handleGameSelect(GameMode.NUMBERS)} className="aspect-square bg-green-400 rounded-[2.5rem] shadow-kids active:shadow-kids-active flex flex-col items-center justify-center border-4 border-white group transition-all">
          <span className="text-7xl md:text-8xl text-white group-hover:scale-110 transition-transform">1</span>
          <span className="text-xl md:text-2xl font-bold text-white mt-2">{strings.numbers}</span>
        </button>
        <button onClick={() => handleGameSelect(GameMode.SHAPES)} className="aspect-square bg-pink-400 rounded-[2.5rem] shadow-kids active:shadow-kids-active flex flex-col items-center justify-center border-4 border-white group transition-all">
          <span className="text-7xl md:text-8xl text-white group-hover:scale-110 transition-transform">▲</span>
          <span className="text-xl md:text-2xl font-bold text-white mt-2">{strings.shapes}</span>
        </button>
        <button onClick={() => handleGameSelect(GameMode.IMAGES)} className="aspect-square bg-blue-400 rounded-[2.5rem] shadow-kids active:shadow-kids-active flex flex-col items-center justify-center border-4 border-white group transition-all">
          <span className="text-7xl md:text-8xl text-white group-hover:scale-110 transition-transform">🍎</span>
          <span className="text-xl md:text-2xl font-bold text-white mt-2">{strings.images}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className={`relative h-screen w-full bg-gradient-to-b from-sky-50 to-white overflow-hidden ${lang === Language.AR ? 'rtl' : 'ltr'}`}>
      {mode === GameMode.HOME ? renderHome() : <GameScreen mode={mode} lang={lang} onExit={() => setMode(GameMode.HOME)} />}
      <audio ref={audioRef} loop src="./music.mp3" preload="auto" style={{ display: 'none' }} />
    </div>
  );
};

export default App;
