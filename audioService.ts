
import { Language } from '../types';

class AudioService {
  private static instance: AudioService;
  private synth: SpeechSynthesis;
  private voices: SpeechSynthesisVoice[] = [];

  private constructor() {
    this.synth = window.speechSynthesis;
    this.loadVoices();
    if (this.synth.onvoiceschanged !== undefined) {
      this.synth.onvoiceschanged = () => this.loadVoices();
    }
  }

  static getInstance() {
    if (!AudioService.instance) {
      AudioService.instance = new AudioService();
    }
    return AudioService.instance;
  }

  private loadVoices() {
    this.voices = this.synth.getVoices();
  }

  private getBestVoice(lang: Language): SpeechSynthesisVoice | null {
    const targetLang = lang === Language.AR ? 'ar' : 'en';
    // محاولة العثور على صوت جوجل النسائي أولاً لأنه الأفضل جودة
    const langVoices = this.voices.filter(v => v.lang.toLowerCase().startsWith(targetLang));
    
    if (langVoices.length === 0) return null;

    const scoredVoices = langVoices.map(v => {
      let score = 0;
      const name = v.name.toLowerCase();
      
      if (name.includes('google')) score += 100;
      if (name.includes('natural')) score += 80;
      if (name.includes('female')) score += 50;
      if (v.lang.toLowerCase().includes('sa') || v.lang.toLowerCase().includes('us')) score += 30;

      return { voice: v, score };
    });

    scoredVoices.sort((a, b) => b.score - a.score);
    return scoredVoices[0].voice;
  }

  speak(text: string, lang: Language = Language.AR) {
    if (!this.synth) return;
    
    // إلغاء أي نطق حالي لمنع التداخل
    this.synth.cancel();

    // تأكيد تحميل الأصوات إذا كانت القائمة فارغة
    if (this.voices.length === 0) {
      this.voices = this.synth.getVoices();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const bestVoice = this.getBestVoice(lang);

    if (bestVoice) {
      utterance.voice = bestVoice;
    }

    utterance.lang = lang === Language.AR ? 'ar-SA' : 'en-US';
    utterance.pitch = 1.1; 
    utterance.rate = 0.9;  
    utterance.volume = 1.0;

    this.synth.speak(utterance);
  }

  playSuccess(lang: Language) {
    const text = lang === Language.AR ? "أَحْسَنْتَ يَا بَطَل!" : "Great job!";
    this.speak(text, lang);
  }

  playError(lang: Language) {
    const text = lang === Language.AR ? "حَاوِل مَرَّةً أُخْرَى" : "Try again!";
    this.speak(text, lang);
  }
}

export const audioService = AudioService.getInstance();
