import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, CheckCircle, ArrowRight, Sparkles, Globe } from 'lucide-react';
import { SupportedLanguage } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { speech } from '../utils/speech';
import { APGovEmblem, MeeSevaOfficialLogo } from './OfficialLogos';

interface WelcomeVoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: SupportedLanguage;
  onSelectLanguage: (lang: SupportedLanguage) => void;
  voiceEnabled: boolean;
  onToggleVoice: (enabled: boolean) => void;
}

export const WelcomeVoiceModal: React.FC<WelcomeVoiceModalProps> = ({
  isOpen,
  onClose,
  currentLang,
  onSelectLanguage,
  voiceEnabled,
  onToggleVoice,
}) => {
  const [selectedLang, setSelectedLang] = useState<SupportedLanguage>(currentLang);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setSelectedLang(currentLang);
  }, [currentLang]);

  useEffect(() => {
    const unsub = speech.addSpeakingListener((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => unsub();
  }, []);

  if (!isOpen) return null;

  const playWelcomeVoice = (lang: SupportedLanguage) => {
    const welcomeText = TRANSLATIONS[lang].welcome_voice_text;
    speech.speak(welcomeText, lang, 0.9);
  };

  const handleLanguageClick = (lang: SupportedLanguage) => {
    setSelectedLang(lang);
    onSelectLanguage(lang);
    if (voiceEnabled) {
      playWelcomeVoice(lang);
    }
  };

  const handleContinue = () => {
    speech.stop();
    onClose();
  };

  return (
    <div
      id="welcome-voice-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div
        id="welcome-voice-modal-content"
        className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 border border-emerald-100 overflow-hidden relative"
      >
        {/* Decorative background glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-emerald-100 rounded-full blur-3xl pointer-events-none opacity-60" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-amber-100 rounded-full blur-3xl pointer-events-none opacity-60" />

        {/* Top AP Emblem & Brand */}
        <div className="text-center relative z-10 flex flex-col items-center">
          <div className="mb-3 hover:scale-105 transition-transform">
            <APGovEmblem size={64} />
          </div>
          <div className="text-xs font-bold uppercase tracking-widest text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full inline-block mb-2 border border-emerald-200">
            Government of Andhra Pradesh • అధికారిక మీ సేవ పోర్టల్
          </div>
          <div className="mb-1">
            <MeeSevaOfficialLogo height={42} showTagline={true} />
          </div>
          <p className="text-sm sm:text-base font-bold text-emerald-800 mt-1">
            ప్రభుత్వ సంక్షేమ పథకాలు మరియు పౌర సేవలు సులభంగా & వేగంగా
          </p>
        </div>

        {/* Language Selection Header */}
        <div className="mt-6 text-center border-t border-slate-100 pt-4">
          <div className="flex items-center justify-center gap-2 text-slate-700 font-bold text-sm mb-3">
            <Globe size={18} className="text-emerald-700" />
            <span>మీ భాషను ఎంచుకోండి / Choose your language / अपनी भाषा चुनें</span>
          </div>

          {/* 3 Main Language Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Telugu */}
            <button
              id="welcome-lang-te"
              onClick={() => handleLanguageClick('te')}
              className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-between gap-2 ${
                selectedLang === 'te'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-md ring-2 ring-emerald-500/30'
                  : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
              }`}
            >
              <span className="text-2xl font-black text-slate-900">తెలుగు</span>
              <span className="text-xs font-medium text-emerald-800">ఆంధ్రప్రదేశ్ (Telugu)</span>
              <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200 mt-1">
                <Volume2 size={12} />
                <span>వినండి</span>
              </div>
            </button>

            {/* English */}
            <button
              id="welcome-lang-en"
              onClick={() => handleLanguageClick('en')}
              className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-between gap-2 ${
                selectedLang === 'en'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-md ring-2 ring-emerald-500/30'
                  : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
              }`}
            >
              <span className="text-xl font-black text-slate-900">English</span>
              <span className="text-xs font-medium text-emerald-800">All Citizens</span>
              <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200 mt-1">
                <Volume2 size={12} />
                <span>Listen</span>
              </div>
            </button>

            {/* Hindi */}
            <button
              id="welcome-lang-hi"
              onClick={() => handleLanguageClick('hi')}
              className={`p-4 rounded-2xl border-2 text-center transition-all flex flex-col items-center justify-between gap-2 ${
                selectedLang === 'hi'
                  ? 'border-emerald-600 bg-emerald-50/80 shadow-md ring-2 ring-emerald-500/30'
                  : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
              }`}
            >
              <span className="text-xl font-black text-slate-900">हिन्दी</span>
              <span className="text-xs font-medium text-emerald-800">राष्ट्रीय भाषा (Hindi)</span>
              <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200 mt-1">
                <Volume2 size={12} />
                <span>सुनिए</span>
              </div>
            </button>
          </div>
        </div>

        {/* Spoken Welcome Box with Live Audio Controls */}
        <div className="mt-5 p-4 rounded-2xl bg-emerald-900 text-white shadow-inner flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${isSpeaking ? 'bg-amber-400 text-emerald-950 animate-pulse' : 'bg-emerald-800 text-emerald-200'}`}>
                <Volume2 size={16} />
              </div>
              <span className="text-xs font-bold text-emerald-200 uppercase tracking-wider">
                {selectedLang === 'te' ? 'వాయిస్ స్వాగతం' : selectedLang === 'hi' ? 'आवाज़ स्वागत संदेश' : 'Spoken Voice Welcome'}
              </span>
            </div>

            {/* Replay voice button */}
            <button
              onClick={() => playWelcomeVoice(selectedLang)}
              className="text-xs bg-amber-400 text-emerald-950 px-3 py-1 rounded-lg font-bold hover:bg-amber-300 transition-colors"
            >
              🔊 {selectedLang === 'te' ? 'మళ్ళీ వినండి' : selectedLang === 'hi' ? 'फिर से सुनें' : 'Replay Voice'}
            </button>
          </div>

          <p className="text-xs sm:text-sm font-medium text-emerald-50 leading-relaxed italic bg-emerald-950/60 p-3 rounded-xl border border-emerald-700/50">
            "{TRANSLATIONS[selectedLang].welcome_voice_text}"
          </p>
        </div>

        {/* Bottom Actions */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          {/* Voice on/off toggle */}
          <button
            onClick={() => {
              const next = !voiceEnabled;
              onToggleVoice(next);
              speech.setVoiceEnabled(next);
            }}
            className="flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 font-semibold"
          >
            {voiceEnabled ? <Volume2 size={16} className="text-emerald-700" /> : <VolumeX size={16} className="text-rose-600" />}
            <span>{voiceEnabled ? 'Voice Guidance: ON' : 'Voice Guidance: OFF'}</span>
          </button>

          {/* Continue button */}
          <button
            id="welcome-modal-continue-btn"
            onClick={handleContinue}
            className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base shadow-md flex items-center justify-center gap-2 transition-transform active:scale-95"
          >
            <span>{TRANSLATIONS[selectedLang].continue_btn}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};
