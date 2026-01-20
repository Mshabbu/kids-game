
import React, { useState, useEffect, useCallback } from 'react';
import { GameMode, GameItem, Language } from '../types';
import { 
  getLettersItems, 
  getNumbersItems, 
  getShapesItems, 
  getImagesItems, 
  UI_STRINGS 
} from '../constants';
import { audioService } from '../services/audioService';
import { adService } from '../services/adService';

interface GameScreenProps {
  mode: GameMode;
  lang: Language;
  onExit: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ mode, lang, onExit }) => {
  const [stage, setStage] = useState(0); 
  const [correctItem, setCorrectItem] = useState<GameItem | null>(null);
  const [shuffledOptions, setShuffledOptions] = useState<GameItem[]>([]);
  const [isSolved, setIsSolved] = useState(false);
  const [itemsList, setItemsList] = useState<GameItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const strings = UI_STRINGS[lang];

  useEffect(() => {
    let list: GameItem[] = [];
    switch (mode) {
      case GameMode.LETTERS: list = getLettersItems(lang); break;
      case GameMode.NUMBERS: list = getNumbersItems(lang); break;
      case GameMode.SHAPES: list = getShapesItems(lang); break;
      case GameMode.IMAGES: list = getImagesItems(lang); break;
    }
    setItemsList(list);
    setCurrentIndex(0);
    setStage(0);
  }, [mode, lang]);

  const nextStage = useCallback(() => {
    if (itemsList.length === 0) return;
    const nextIdx = currentIndex % itemsList.length;
    const correct = itemsList[nextIdx];
    let wrong;
    do {
      wrong = itemsList[Math.floor(Math.random() * itemsList.length)];
    } while (wrong.id === correct.id);

    setCorrectItem(correct);
    setShuffledOptions([correct, wrong].sort(() => Math.random() - 0.5));
    setIsSolved(false);
    audioService.speak(correct.speechLabel, lang);
  }, [currentIndex, itemsList, lang]);

  useEffect(() => {
    if (itemsList.length > 0) {
      nextStage();
    }
  }, [itemsList, nextStage]);

  const handleChoice = (item: GameItem) => {
    if (isSolved) return;
    if (item.id === correctItem?.id) {
      setIsSolved(true);
      audioService.playSuccess(lang);
      setTimeout(() => {
        if (stage >= 3) {
          handleRoundEnd();
        } else {
          setStage(prev => prev + 1);
          setCurrentIndex(prev => (prev + 1) % itemsList.length);
        }
      }, 1800);
    } else {
      audioService.playError(lang);
    }
  };

  const handleRoundEnd = () => {
    // عرض الإعلان البيني الحقيقي بعد الجولة (4 مراحل)
    adService.showInterstitial();
    setStage(0);
    setCurrentIndex(prev => (prev + 1) % itemsList.length);
  };

  if (!correctItem) return null;

  return (
    <div className={`flex flex-col items-center justify-between h-full w-full py-8 px-4 relative overflow-hidden ${lang === Language.AR ? 'rtl' : 'ltr'}`}>
      <div className="flex justify-between w-full items-center mb-4 z-10 px-4">
        <button onClick={onExit} className="bg-red-500 text-white rounded-full p-4 shadow-kids hover:bg-red-600 active:shadow-kids-active transition-all">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
        </button>
        <div className="bg-white/90 backdrop-blur-sm rounded-full px-6 py-2 shadow-md text-2xl font-bold text-sky-600 border-4 border-sky-100">
           {strings.stage} {stage + 1} / 4
        </div>
      </div>

      <div className="flex-1 w-full flex flex-col items-center justify-center gap-12 md:gap-20">
        {/* منطقة ظل العنصر */}
        <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center bg-white/20 rounded-full border-4 border-dashed border-sky-200">
            <div className={`absolute inset-0 flex items-center justify-center text-[9rem] md:text-[12rem] transition-all duration-1000 ${isSolved ? 'opacity-0 scale-150 rotate-12' : 'opacity-15 grayscale brightness-0'}`}>{correctItem.content}</div>
            <div className={`absolute inset-0 flex items-center justify-center text-[9rem] md:text-[12rem] drop-shadow-2xl transition-all duration-700 ease-out ${isSolved ? 'scale-110 opacity-100 rotate-0' : 'scale-0 opacity-0 -rotate-12'} ${correctItem.color.replace('bg-', 'text-')}`}>{correctItem.content}</div>
            {isSolved && <div className="absolute -top-12 text-4xl font-black text-green-500 animate-bounce text-center w-full drop-shadow-sm">{strings.wellDone}</div>}
        </div>

        {/* الخيارات */}
        <div className="flex gap-8 md:gap-12 w-full justify-center px-4">
          {shuffledOptions.map((item) => (
            <button 
              key={item.id} 
              onClick={() => handleChoice(item)} 
              disabled={isSolved} 
              className={`w-40 h-40 md:w-48 md:h-48 rounded-3xl flex items-center justify-center text-7xl md:text-8xl text-white shadow-kids active:shadow-kids-active transition-all border-8 border-white ${item.color} ${isSolved && item.id === correctItem.id ? 'opacity-0 scale-50' : 'opacity-100'} ${isSolved && item.id !== correctItem.id ? 'grayscale opacity-50' : ''}`}
            >
              {item.content}
            </button>
          ))}
        </div>
      </div>
      
      {/* مساحة للإعلان السفلي */}
      <div className="h-16 w-full"></div>
    </div>
  );
};
